export const openapiSpec = {
  openapi: "3.0.3",
  info: {
    title: "ChargeShare API",
    version: "1.0.0",
    description: "API de agendamento de carregadores EV em condomínios",
  },
  servers: [{ url: "http://localhost:3000/api" }],
  components: {
    securitySchemes: {
      BearerAuth: { type: "http", scheme: "bearer", bearerFormat: "JWT" },
    },
    schemas: {
      Booking: {
        type: "object",
        properties: {
          id: { type: "string" },
          stationName: { type: "string" },
          connectorType: { type: "string", enum: ["TYPE2", "CCS2", "GBT", "NEMA"] },
          powerKW: { type: "number" },
          pricePerKWh: { type: "number" },
          startTime: { type: "string", format: "date-time" },
          endTime: { type: "string", format: "date-time" },
          status: { type: "string", enum: ["scheduled", "completed", "cancelled"] }
        },
        required: ["id","stationName","connectorType","powerKW","pricePerKWh","startTime","endTime","status"]
      },
      CreateBookingRequest: {
        type: "object",
        properties: {
          stationName: { type: "string" },
          connectorType: { type: "string", enum: ["TYPE2", "CCS2", "GBT", "NEMA"] },
          powerKW: { type: "number" },
          pricePerKWh: { type: "number" },
          startTime: { type: "string", format: "date-time" },
          endTime: { type: "string", format: "date-time" },
          status: { type: "string", enum: ["scheduled", "completed", "cancelled"] }
        },
        required: ["stationName","connectorType","powerKW","pricePerKWh","startTime","endTime","status"]
      },
      UpdateBookingRequest: {
        type: "object",
        properties: {
          stationName: { type: "string" },
          connectorType: { type: "string", enum: ["TYPE2", "CCS2", "GBT", "NEMA"] },
          powerKW: { type: "number" },
          pricePerKWh: { type: "number" },
          startTime: { type: "string", format: "date-time" },
          endTime: { type: "string", format: "date-time" },
          status: { type: "string", enum: ["scheduled", "completed", "cancelled"] }
        }
      },
      LoginRequest: {
        type: "object",
        properties: {
          email: { type: "string", format: "email" },
          password: { type: "string", minLength: 6 }
        },
        required: ["email","password"]
      },
      LoginResponse: {
        type: "object",
        properties: {
          token: { type: "string" },
          user: {
            type: "object",
            properties: {
              id: { type: "string" },
              name: { type: "string" },
              email: { type: "string", format: "email" }
            },
            required: ["id","name","email"]
          }
        },
        required: ["token","user"]
      }
    }
  },
  paths: {
    "/auth/login": {
      post: {
        summary: "Login",
        requestBody: {
          required: true,
          content: { "application/json": { schema: { $ref: "#/components/schemas/LoginRequest" } } }
        },
        responses: {
          "200": { description: "OK", content: { "application/json": { schema: { $ref: "#/components/schemas/LoginResponse" }}} },
          "401": { description: "Credenciais inválidas" }
        }
      }
    },
    "/bookings": {
      get: {
        summary: "Listar bookings",
        security: [{ BearerAuth: [] }],
        responses: {
          "200": { description: "OK", content: { "application/json": { schema: { type: "array", items: { $ref: "#/components/schemas/Booking" }}}}}
        }
      },
      post: {
        summary: "Criar booking",
        security: [{ BearerAuth: [] }],
        requestBody: {
          required: true,
          content: { "application/json": { schema: { $ref: "#/components/schemas/CreateBookingRequest" } } }
        },
        responses: {
          "201": { description: "Created", content: { "application/json": { schema: { $ref: "#/components/schemas/Booking" }}} },
          "400": { description: "Validação" },
          "409": { description: "Conflito de horário" }
        }
      }
    },
    "/bookings/{id}": {
      get: {
        summary: "Detalhar booking",
        security: [{ BearerAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        responses: {
          "200": { description: "OK", content: { "application/json": { schema: { $ref: "#/components/schemas/Booking" }}} },
          "404": { description: "Não encontrado" }
        }
      },
      put: {
        summary: "Atualizar booking",
        security: [{ BearerAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        requestBody: {
          required: true,
          content: { "application/json": { schema: { $ref: "#/components/schemas/UpdateBookingRequest" } } }
        },
        responses: {
          "200": { description: "OK", content: { "application/json": { schema: { $ref: "#/components/schemas/Booking" }}} },
          "400": { description: "Validação" },
          "404": { description: "Não encontrado" },
          "409": { description: "Conflito de horário" }
        }
      },
      delete: {
        summary: "Excluir booking",
        security: [{ BearerAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        responses: {
          "204": { description: "Sem conteúdo" },
          "404": { description: "Não encontrado" }
        }
      }
    }
  }
} as const;