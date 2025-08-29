import { randomUUID } from "crypto";
import { Booking } from "./booking.entity";
import { BookingRepository } from "./booking.repository";
import { HttpError } from "../../middlewares/error.middleware";

function overlaps(aStart: string, aEnd: string, bStart: string, bEnd: string) {
  
  return aStart < bEnd && aEnd > bStart;
}

function ensureNoOverlap(stationName: string, startTime: string, endTime: string, ignoreId?: string) {
  const all = BookingRepository.list().filter(b => b.stationName === stationName);
  const conflict = all.find(b => b.id !== ignoreId && overlaps(startTime, endTime, b.startTime, b.endTime));
  if (conflict) {
    throw new HttpError(409, "Conflito de horário: já existe agendamento para esta estação neste período.");
  }
}

export const BookingService = {
  list: () => BookingRepository.list(),

  get: (id: string) => {
    const b = BookingRepository.findById(id);
    if (!b) throw new HttpError(404, "Agendamento não encontrado");
    return b;
  },

  create: (input: Omit<Booking, "id">) => {
    if (input.endTime <= input.startTime) {
      throw new HttpError(400, "endTime deve ser maior que startTime");
    }
    ensureNoOverlap(input.stationName, input.startTime, input.endTime);
    const booking: Booking = { id: randomUUID(), ...input };
    return BookingRepository.create(booking);
  },

  update: (id: string, patch: Partial<Omit<Booking, "id">>) => {
    const current = BookingRepository.findById(id);
    if (!current) throw new HttpError(404, "Agendamento não encontrado");

    const candidate = { ...current, ...patch };

    if (candidate.endTime <= candidate.startTime) {
      throw new HttpError(400, "endTime deve ser maior que startTime");
    }

    ensureNoOverlap(candidate.stationName, candidate.startTime, candidate.endTime, id);

    const updated = BookingRepository.update(id, patch);
    if (!updated) throw new HttpError(404, "Agendamento não encontrado");
    return updated;
  },

  remove: (id: string) => {
    const ok = BookingRepository.remove(id);
    if (!ok) throw new HttpError(404, "Agendamento não encontrado");
  }
};