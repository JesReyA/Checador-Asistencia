from decimal import Decimal
from sqlalchemy import String, Numeric, Boolean, text, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.db.database import Base
from typing import TYPE_CHECKING

if TYPE_CHECKING:
    from app.models.chequeos import Chequeo

class Ubicacion(Base):

    __tablename__ = "ubicaciones"

    id:Mapped[int] = mapped_column(primary_key=True)

    # Relacion uno a muchos con chequeos (cae el muchos, por lo tanto aqui cae la llave foranea)
    chequeo_id: Mapped[int] = mapped_column(ForeignKey("chequeos.id"))

    coordenada_latitud:Mapped[Decimal] = mapped_column(Numeric(10, 8))

    coordenada_longitud:Mapped[Decimal] = mapped_column(Numeric(11, 8))

    precision_metros: Mapped[int] = mapped_column(nullable=True)

    nombre_lugar: Mapped[str] = mapped_column(String(150), nullable=True)

    direccion_texto: Mapped[str] = mapped_column(String(255), nullable=True)

    es_ubicacion_en_vivo: Mapped[bool] = mapped_column(Boolean, nullable=True, server_default=text("False"))

    # Relacion inversa con Chequeo
    chequeos: Mapped["Chequeo"] = relationship(back_populates="ubicaciones")