import {
	Entity,
	PrimaryGeneratedColumn,
	Column,
	CreateDateColumn,
	UpdateDateColumn,
	OneToMany
} from 'typeorm';
import { Post } from './Post.js';

@Entity()
export class User {
	@PrimaryGeneratedColumn()
	id!: number;

	@Column({ type: 'varchar', length: 50, unique: true })
	username!: string;

	@Column({ type: 'varchar', length: 255, unique: true })
	email!: string;

	@Column({ type: 'varchar', length: 255 })
	password!: string;

	@CreateDateColumn()
	createdAt!: Date;

	@UpdateDateColumn()
	updatedAt!: Date;

	@OneToMany(() => Post, (post) => post.author)
	posts!: Post[];
}
