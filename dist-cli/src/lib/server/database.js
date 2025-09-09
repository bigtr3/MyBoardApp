"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppDataSource = void 0;
exports.initializeDatabase = initializeDatabase;
const typeorm_1 = require("typeorm");
const User_js_1 = require("./entities/User.js");
const Post_js_1 = require("./entities/Post.js");
require("reflect-metadata");
exports.AppDataSource = new typeorm_1.DataSource({
    type: 'sqlite',
    database: 'database.sqlite',
    synchronize: false,
    logging: false,
    entities: [User_js_1.User, Post_js_1.Post],
    migrations: [__dirname + '/../../../src/migrations/*.js'],
    subscribers: []
});
async function initializeDatabase() {
    try {
        if (!exports.AppDataSource.isInitialized) {
            await exports.AppDataSource.initialize();
            console.log('데이터베이스 연결 성공');
        }
    }
    catch (error) {
        console.error('데이터베이스 연결 실패:', error);
        throw error;
    }
}
