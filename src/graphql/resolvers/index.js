const db = require('../../database/db');

const cleanData = (data) => {
    return Object.fromEntries(
        Object.entries(data).filter(([key, value]) => value !== undefined)
    );
};

const hasData = (data) => {
    return Object.keys(data).length > 0;
};

const resolvers = {
    Query: {
        poets: async () => {
            return await db('poet').select('*');
        },

        poet: async (_, { poet_code }) => {
            return await db('poet')
                .where({ poet_code })
                .first();
        },

        customers: async () => {
            return await db('customer').select('*');
        },

        customer: async (_, { customer_code }) => {
            return await db('customer')
                .where({ customer_code })
                .first();
        },

        publications: async () => {
            return await db('publication').select('*');
        },

        publication: async (_, { publication_code }) => {
            return await db('publication')
                .where({ publication_code })
                .first();
        },

        poems: async () => {
            return await db('poem').select('*');
        },

        poem: async (_, { poem_code }) => {
            return await db('poem')
                .where({ poem_code })
                .first();
        },

        sales: async () => {
            return await db('sale')
                .select(
                    'sale_code',
                    db.raw("DATE_FORMAT(date, '%Y-%m-%d') as date"),
                    'amount',
                    'customer_code'
                );
        },

        sale: async (_, { sale_code }) => {
            return await db('sale')
                .select(
                    'sale_code',
                    db.raw("DATE_FORMAT(date, '%Y-%m-%d') as date"),
                    'amount',
                    'customer_code'
                )
                .where({ sale_code })
                .first();
        },

        poemPublications: async () => {
            return await db('poem_publication').select('*');
        },

        poemPublication: async (_, { poem_code, publication_code }) => {
            return await db('poem_publication')
                .where({ poem_code, publication_code })
                .first();
        },

        salePublications: async () => {
            return await db('sale_publication').select('*');
        },

        salePublication: async (_, { sale_code, publication_code }) => {
            return await db('sale_publication')
                .where({ sale_code, publication_code })
                .first();
        },

        poetPoems: async () => {
            const result = await db.raw('CALL sp_poeta_poema14571()');
            return result[0][0];
        },

        saleCustomers: async () => {
            return await db('sale')
                .join('customer', 'sale.customer_code', 'customer.customer_code')
                .select(
                    'sale.sale_code',
                    db.raw("DATE_FORMAT(sale.date, '%Y-%m-%d') as date"),
                    'sale.amount',
                    'customer.customer_code',
                    'customer.first_name',
                    'customer.surname'
                );
        },

        publicationPoems: async () => {
            return await db('publication')
                .join('poem_publication', 'publication.publication_code', 'poem_publication.publication_code')
                .join('poem', 'poem_publication.poem_code', 'poem.poem_code')
                .select(
                    'publication.publication_code',
                    'publication.title',
                    'publication.price',
                    'poem.poem_code',
                    'poem.poem_title'
                );
        }
    },

    Mutation: {
        addPoet: async (_, { poet_code, first_name, surname, address, postcode, telephone_number }) => {
            await db('poet').insert({
                poet_code,
                first_name,
                surname,
                address,
                postcode,
                telephone_number
            });

            return await db('poet')
                .where({ poet_code })
                .first();
        },

        updatePoet: async (_, { poet_code, first_name, surname, address, postcode, telephone_number }) => {
            const data = cleanData({
                first_name,
                surname,
                address,
                postcode,
                telephone_number
            });

            if (hasData(data)) {
                await db('poet')
                    .where({ poet_code })
                    .update(data);
            }

            return await db('poet')
                .where({ poet_code })
                .first();
        },

        deletePoet: async (_, { poet_code }) => {
            await db('poet')
                .where({ poet_code })
                .del();

            return `Poeta con codigo ${poet_code} eliminado`;
        },

        addCustomer: async (_, { customer_code, first_name, surname, address, postcode, telephone_number }) => {
            await db('customer').insert({
                customer_code,
                first_name,
                surname,
                address,
                postcode,
                telephone_number
            });

            return await db('customer')
                .where({ customer_code })
                .first();
        },

        updateCustomer: async (_, { customer_code, first_name, surname, address, postcode, telephone_number }) => {
            const data = cleanData({
                first_name,
                surname,
                address,
                postcode,
                telephone_number
            });

            if (hasData(data)) {
                await db('customer')
                    .where({ customer_code })
                    .update(data);
            }

            return await db('customer')
                .where({ customer_code })
                .first();
        },

        deleteCustomer: async (_, { customer_code }) => {
            await db('customer')
                .where({ customer_code })
                .del();

            return `Cliente con codigo ${customer_code} eliminado`;
        },

        addPublication: async (_, { publication_code, title, price }) => {
            await db('publication').insert({
                publication_code,
                title,
                price
            });

            return await db('publication')
                .where({ publication_code })
                .first();
        },

        updatePublication: async (_, { publication_code, title, price }) => {
            const data = cleanData({
                title,
                price
            });

            if (hasData(data)) {
                await db('publication')
                    .where({ publication_code })
                    .update(data);
            }

            return await db('publication')
                .where({ publication_code })
                .first();
        },

        deletePublication: async (_, { publication_code }) => {
            await db('publication')
                .where({ publication_code })
                .del();

            return `Publicacion con codigo ${publication_code} eliminada`;
        },

        addPoem: async (_, { poem_code, poem_title, poem_contents, poet_code }) => {
            await db('poem').insert({
                poem_code,
                poem_title,
                poem_contents,
                poet_code
            });

            return await db('poem')
                .where({ poem_code })
                .first();
        },

        updatePoem: async (_, { poem_code, poem_title, poem_contents, poet_code }) => {
            const data = cleanData({
                poem_title,
                poem_contents,
                poet_code
            });

            if (hasData(data)) {
                await db('poem')
                    .where({ poem_code })
                    .update(data);
            }

            return await db('poem')
                .where({ poem_code })
                .first();
        },

        deletePoem: async (_, { poem_code }) => {
            await db('poem')
                .where({ poem_code })
                .del();

            return `Poema con codigo ${poem_code} eliminado`;
        },

        addSale: async (_, { sale_code, date, amount, customer_code }) => {
            await db('sale').insert({
                sale_code,
                date,
                amount,
                customer_code
            });

            return await db('sale')
                .select(
                    'sale_code',
                    db.raw("DATE_FORMAT(date, '%Y-%m-%d') as date"),
                    'amount',
                    'customer_code'
                )
                .where({ sale_code })
                .first();
        },

        updateSale: async (_, { sale_code, date, amount, customer_code }) => {
            const data = cleanData({
                date,
                amount,
                customer_code
            });

            if (hasData(data)) {
                await db('sale')
                    .where({ sale_code })
                    .update(data);
            }

            return await db('sale')
                .select(
                    'sale_code',
                    db.raw("DATE_FORMAT(date, '%Y-%m-%d') as date"),
                    'amount',
                    'customer_code'
                )
                .where({ sale_code })
                .first();
        },

        deleteSale: async (_, { sale_code }) => {
            await db('sale')
                .where({ sale_code })
                .del();

            return `Venta con codigo ${sale_code} eliminada`;
        },

        addPoemPublication: async (_, { poem_code, publication_code }) => {
            await db('poem_publication').insert({
                poem_code,
                publication_code
            });

            return await db('poem_publication')
                .where({ poem_code, publication_code })
                .first();
        },

        updatePoemPublication: async (_, { poem_code, publication_code, new_poem_code, new_publication_code }) => {
            const data = cleanData({
                poem_code: new_poem_code,
                publication_code: new_publication_code
            });

            if (hasData(data)) {
                await db('poem_publication')
                    .where({ poem_code, publication_code })
                    .update(data);
            }

            return await db('poem_publication')
                .where({
                    poem_code: new_poem_code || poem_code,
                    publication_code: new_publication_code || publication_code
                })
                .first();
        },

        deletePoemPublication: async (_, { poem_code, publication_code }) => {
            await db('poem_publication')
                .where({ poem_code, publication_code })
                .del();

            return `Relacion poem_publication eliminada`;
        },

        addSalePublication: async (_, { sale_code, publication_code }) => {
            await db('sale_publication').insert({
                sale_code,
                publication_code
            });

            return await db('sale_publication')
                .where({ sale_code, publication_code })
                .first();
        },

        updateSalePublication: async (_, { sale_code, publication_code, new_sale_code, new_publication_code }) => {
            const data = cleanData({
                sale_code: new_sale_code,
                publication_code: new_publication_code
            });

            if (hasData(data)) {
                await db('sale_publication')
                    .where({ sale_code, publication_code })
                    .update(data);
            }

            return await db('sale_publication')
                .where({
                    sale_code: new_sale_code || sale_code,
                    publication_code: new_publication_code || publication_code
                })
                .first();
        },

        deleteSalePublication: async (_, { sale_code, publication_code }) => {
            await db('sale_publication')
                .where({ sale_code, publication_code })
                .del();

            return `Relacion sale_publication eliminada`;
        }
    }
};

module.exports = resolvers;