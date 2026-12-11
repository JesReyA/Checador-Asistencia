from pydantic import BaseModel
from app.models.enums import Rol, EstadoTrabajador

class Usuarios(BaseModel):
   id: int
   nombre: str
   apellido_paterno: str
   apellido_materno: str
   rol: Rol
   numero_telefono: str
   correo: str
   estado_trabajador: EstadoTrabajador