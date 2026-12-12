from sqlalchemy import String, Enum as SQLEnum
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.db.database import Base
from app.models.enums import Rol, EstadoTrabajador
from typing import TYPE_CHECKING

if TYPE_CHECKING:
    from app.models.chequeos import Chequeo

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

    estado_trabajador: Mapped[EstadoTrabajador] = mapped_column(
        SQLEnum(EstadoTrabajador, name="estado_trabajador", create_type=False), 
        nullable=False,
        server_default=EstadoTrabajador.ACTIVO.value,
    )

    # Relación uno a muchos con chequeos
    chequeos: Mapped[list["Chequeo"]]= relationship(
        back_populates="usuarios", cascade="all, delete-orphan"
    )