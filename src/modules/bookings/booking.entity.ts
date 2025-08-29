export interface Booking {
  id: string;
  stationName: string;    
  connectorType: "TYPE2" | "CCS2" | "GBT" | "NEMA";
  powerKW: number;        
  pricePerKWh: number;    
  startTime: string;      
  endTime: string;        
  status: "scheduled" | "completed" | "cancelled";
}