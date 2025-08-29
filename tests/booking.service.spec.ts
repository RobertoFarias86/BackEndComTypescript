import { BookingService } from "../src/modules/bookings/booking.service";
import { BookingRepository } from "../src/modules/bookings/booking.repository";
import { Booking } from "../src/modules/bookings/booking.entity";
import { HttpError } from "../src/middlewares/error.middleware";


beforeEach(() => {
  BookingRepository.list().splice(0); 
});

describe("BookingService", () => {
  const baseInput: Omit<Booking, "id"> = {
    stationName: "Wallbox Bloco A",
    connectorType: "TYPE2",
    powerKW: 7.4,
    pricePerKWh: 1.2,
    startTime: "2025-09-01T08:00:00.000Z",
    endTime: "2025-09-01T10:00:00.000Z",
    status: "scheduled",
  };

  it("1) deve criar um booking com sucesso", () => {
    const created = BookingService.create(baseInput);

    expect(created).toHaveProperty("id");
    expect(created.stationName).toBe("Wallbox Bloco A");
    expect(BookingRepository.list()).toHaveLength(1);
  });

  it("2) deve lançar CONFLITO (409) ao criar sobreposição na mesma estação", () => {
    // cria o primeiro (08:00 - 10:00)
    BookingService.create(baseInput);

    // tenta criar outro que conflita (09:00 - 11:00)
    try {
      BookingService.create({
        ...baseInput,
        startTime: "2025-09-01T09:00:00.000Z",
        endTime: "2025-09-01T11:00:00.000Z",
      });
      // se não lançou erro, falha o teste
      fail("Era esperado lançar HttpError(409) por conflito de horário");
    } catch (err: any) {
      // Se você aplicou o HttpError no service, os asserts abaixo funcionam:
      expect(err).toBeInstanceOf(HttpError);
      expect(err.status).toBe(409);
      expect(err.message).toContain("Conflito de horário");

      // (Caso não tenha aplicado HttpError ainda, pelo menos valida a mensagem)
      // expect(String(err.message)).toContain("Conflito de horário");
    }
  });

  it("3) deve lançar 400 quando endTime <= startTime", () => {
    try {
      BookingService.create({
        ...baseInput,
        startTime: "2025-09-01T10:00:00.000Z",
        endTime: "2025-09-01T09:00:00.000Z",
      });
      fail("Era esperado lançar HttpError(400) por janela inválida");
    } catch (err: any) {
      expect(err).toBeInstanceOf(HttpError);
      expect(err.status).toBe(400);
      expect(err.message).toContain("endTime deve ser maior que startTime");
    }
  });
});