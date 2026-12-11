from enum import Enum

class Rol (str, Enum):
    ADMIN = "admin"
    TRABAJADOR = "trabajador"

class TipoChequeo (str, Enum):
    ENTRADA = "entrada"
    INICIO_COMIDA = "inicio_comida"
    REGRESO_COMIDA = "regreso_comida"
    SALIDA = "salida"

class OrigenChequeo (str, Enum):
    WEB = "web"
    WHATSAPP = "whatsapp"

class EstadoTrabajador (str, Enum):
    ACTIVO = "activo"
    INACTIVO = "inactivo"