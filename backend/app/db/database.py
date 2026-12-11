from sqlachemy.orm import DeclarativeBase

# Sirve como clase padre de la que heredan todos los modelos/tablas
# Para que el ORM sepa que las clases representan tablas en la base de datos

class Base(DeclarativeBase):
    pass