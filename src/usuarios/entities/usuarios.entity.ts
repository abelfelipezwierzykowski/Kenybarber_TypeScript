import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('usuarios') // nome da tabela no banco
export class Usuario {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nome: string;

  @Column({ unique: true })
  email: string;

  @Column()
  senha: string;
}
