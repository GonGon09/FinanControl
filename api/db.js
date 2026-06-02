// import { Pool } from 'pg';

// const BD = new Pool({
//     user: 'postgres',
//     host: 'localhost',
//     password: 'postgres',
//     database: 'bd_finan_control_3A',
//     port: '5432'
// })


// const testarConexao = async () => {
//     try {
//         const cliente = await BD.connect();
//         console.log('Conexao estabelecida');
//         cliente.release();
//     } catch (error) {
//         console.error('Erro ao conectar com o banco', error.message)
//     }
// }

// export { BD, testarConexao }

import { Pool } from 'pg';

const BD = new Pool({
    connectionString: 'postgres://postgres.lzosvinursndyewfkovz:1Aen3FpdD2AdM1Bf@aws-1-us-east-1.pooler.supabase.com:5432/postgres',
    ssl: {
        rejectUnauthorized: false
    }
});

const testarConexao = async () => {
    try {
        const cliente = await BD.connect();
        console.log('Conexão estabelecida com Supabase');
        cliente.release();
    } catch (error) {
        console.error('Erro ao conectar:', error.message);
    }
}

export { BD, testarConexao };