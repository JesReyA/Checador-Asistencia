from sqlalchemy import String, Enum as SQLEnum
from sqlalchemy.orm import Mapped, mapped_column
from app.db import Base
from app.models.enums import Rol, EstadoTrabajador

class Usuario(Base):   
    __tablename__ = "usuarios"  #Nombre de la base de datos

    id: Mapped[int] = mapped_column(primary_key=True)
    
    nombre: Mapped[str] = mapped_column(String(150), nullable=False)
    
    apellido_paterno: Mapped[str] = mapped_column(String(150), nullable=False)
    
    apellido_materno: Mapped[str] = mapped_column(String(150), nullable=True)
    
    rol: Mapped[Rol] = mapped_column(
        SQLEnum(Rol, name="rol", create_type=False),
        nullable=False,
        server_default=Rol.TRABAJADOR.value,
    )

    numero_telefono: Mapped[str] = mapped_column(String(20), nullable=False)

    correo: Mapped[str] = mapped_column(String(150), nullable=True)

    password_hash: Mapped[str] = mapped_column(String(255), nullable=True)

    estado_trabajador: Mapped[str] = mapped_column(
        SQLEnum(EstadoTrabajador, name="estado_trabajador", create_type=False), 
        nullable=False,
        server_default=EstadoTrabajador.ACTIVO.value,
    )