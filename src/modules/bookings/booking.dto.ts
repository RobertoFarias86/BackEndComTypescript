import {
  IsIn,
  IsISO8601,
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsString,
  Length,
  Min,
  IsOptional,
} from "class-validator";

export class CreateBookingDTO {
  @IsString()
  @IsNotEmpty()
  @Length(3, 100)
  stationName!: string;

  @IsString()
  @IsIn(["TYPE2", "CCS2", "GBT", "NEMA"])
  connectorType!: "TYPE2" | "CCS2" | "GBT" | "NEMA";

  @IsNumber()
  @IsPositive()
  powerKW!: number;

  @IsNumber()
  @Min(0)
  pricePerKWh!: number;

  @IsISO8601({}, { message: "startTime deve ser ISO 8601" })
  startTime!: string;

  @IsISO8601({}, { message: "endTime deve ser ISO 8601" })
  endTime!: string;

  @IsString()
  @IsIn(["scheduled", "completed", "cancelled"])
  status!: "scheduled" | "completed" | "cancelled";
}

export class UpdateBookingDTO {
  @IsOptional()
  @IsString()
  @Length(3, 100)
  stationName?: string;

  @IsOptional()
  @IsString()
  @IsIn(["TYPE2", "CCS2", "GBT", "NEMA"])
  connectorType?: "TYPE2" | "CCS2" | "GBT" | "NEMA";

  @IsOptional()
  @IsNumber()
  @IsPositive()
  powerKW?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  pricePerKWh?: number;

  @IsOptional()
  @IsISO8601({}, { message: "startTime deve ser ISO 8601" })
  startTime?: string;

  @IsOptional()
  @IsISO8601({}, { message: "endTime deve ser ISO 8601" })
  endTime?: string;

  @IsOptional()
  @IsString()
  @IsIn(["scheduled", "completed", "cancelled"])
  status?: "scheduled" | "completed" | "cancelled";
}