import { createClient } from '@supabase/supabase-js'
import { faker } from '@faker-js/faker'
import dotenv from 'dotenv'
import { ca } from 'zod/v4/locales'
dotenv.config({path: '.env.local'})

// Para scripts de Node.js, usar cliente directo con service role key
const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE
)


export const categories = [
    "Food",
    "Transport",
    "Utilities",
    "Education",
    "Housing",
    "Health",
    'Other'
]


async function seedUsers(){
    for (let i = 0; i < 5; i++){
        try {
            const {data, error} = await supabase.auth.admin.createUser({
                email: faker.internet.email(),
                password: 'password',
            }); 
            if (error){
                throw new Error(`${error.message}`);
            }
            console.log('user added:', data.user.email);

        }catch(error){
            console.error('Error creating user:', error);
        }
    }    
}


async function seed(){
    await seedUsers();
    let transactions = [];

    const {data:{users}, error: errorUsers} = await supabase.auth.admin.listUsers();
    if(errorUsers){
        console.error('Error fetching users:', errorUsers);
        return;
    }
    const userIds = users?.map(user => user.id)

    for (let i = 0; i < 20; i++) {
        const created_at = faker.date.past();
        let type, category = null;
        const user_id = faker.helpers.arrayElement(userIds);


        const typeBias = Math.random();
        
        if (typeBias < 0.80){
            type = 'Expense';
            category = faker.helpers.arrayElement(categories);
        }else if (typeBias < 0.90) {
            type = 'Income';
        }else{
            type = faker.helpers.arrayElement([
                'Investment',
                'Saving'
            ])
        }
        
        let amount 

        switch(type){
            case 'Income':
                amount = faker.number.int({
                    min:2000,
                    max:9000,
                })
                break;
            case 'Expense':
                amount = faker.number.int({
                    min:100,
                    max:1000,
                })
                break;
            case 'Investment':
                amount = faker.number.int({
                    min:1000,
                    max:5000,
                })
                break;
            case 'Saving':
                amount = faker.number.int({
                    min:500,
                    max:2000,
                })
                break;
        }

        transactions.push({
            created_at,
            amount,
            type,
            description: faker.lorem.sentence(),
            category,
            user_id,
        });

    }

    const {error} = await supabase.from('transactions').insert(transactions);
    if (error) {
        console.error('Error inserting transactions:', error);
    }else{
        console.log(`Inserted ${transactions.length} transactions`);
    }
}

seed().catch(console.error);