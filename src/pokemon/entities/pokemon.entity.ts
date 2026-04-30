import {  Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

@Schema()
export class Pokemon extends Document{

   @Prop({ unique: true, index: true }) // Prop es un decorador que se usa para definir las propiedades de la clase Pokemon, en este caso se define la propiedad name como un string único e indexado.
    name!: string;

    @Prop({ unique: true, index: true })
    no!: number;
}


export const PokemonSchema = SchemaFactory.createForClass(Pokemon); // sirve para crear el esquema de mongoose a partir de la clase Pokemon, es decir, convierte la clase Pokemon en un esquema de mongoose que se puede usar para interactuar con la base de datos.


