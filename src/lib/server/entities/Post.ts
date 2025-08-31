import {
	Entity,
	PrimaryGeneratedColumn,
	Column,
	ManyToOne,
	JoinColumn,
	CreateDateColumn,
	UpdateDateColumn
} from 'typeorm';
import { User } from './User.js';

@Entity()
export class Post {
	@PrimaryGeneratedColumn()
	id!: number;

	@Column({ type: 'varchar', length: 255 })
	title!: string;

	@Column({ type: 'text' })
	content!: string;

	@Column({ type: 'int' })
	authorId!: number;

	@ManyToOne(() => User, (user) => user.posts)
	@JoinColumn({ name: 'authorId' })
	author!: User;

	@CreateDateColumn()
	createdAt!: Date;

	@UpdateDateColumn()
	updatedAt!: Date;
}
