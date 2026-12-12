from sqlalchemy import String, func, DateTime, ForeignKey, Enum as SQLEnum
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.db.database import Base
from app.models.enums import OrigenChequeo, TipoChequeo
from datetime import datetime
from typing import TYPE_CHECKING

# Evita importaciones circulares en las relaciones
if TYPE_CHECKING:
    from app.models.ubicaciones import Ubicacion
    from app.models.usuarios import Usuario

class Chequeo(Base):
    __tablename__ = "chequeos"

    id: Mapped[int] = mapped_column (primary_key=True)

    # Relacion uno a muchos con usuarios
    trabajador_id: Mapped[int] = mapped_column(ForeignKey("usuarios.id"))
    
    tipo_chequeo: Mapped[TipoChequeo] = mapped_column(
    SQLEnum(TipoChequeo, name="tipo_chequeo", create_type=False),
    nullable=False,
    )

    hora_chequeo: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default = func.now()
    )

    origen: Mapped[OrigenChequeo]= mapped_column(
        SQLEnum(OrigenChequeo, name= "origen", create_type=False),
        nullable=False,
    )

    whatsapp_message_id: Mapped[str | None] = mapped_column(String(100), nullable=True)

    # Relacion uno a muchos con ubicaciones
    ubicaciones: Mapped[list["Ubicacion"]] = relationship(
        back_populates="chequeos", cascade="all, delete-orphan"
    )

    # Relación inversa con Usuario
    usuarios: Mapped["Usuario"] = relationship(back_populates="chequeos")