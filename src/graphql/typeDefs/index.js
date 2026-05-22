const { gql } = require('apollo-server');

const typeDefs = gql`
    type Poet {
        poet_code: Int!
        first_name: String
        surname: String
        address: String
        postcode: String
        telephone_number: String
    }

    type Customer {
        customer_code: Int!
        first_name: String
        surname: String
        address: String
        postcode: String
        telephone_number: String
    }

    type Publication {
        publication_code: Int!
        title: String
        price: Float
    }

    type Poem {
        poem_code: Int!
        poem_title: String
        poem_contents: String
        poet_code: Int
    }

    type Sale {
        sale_code: Int!
        date: String
        amount: Float
        customer_code: Int
    }

    type PoemPublication {
        poem_code: Int!
        publication_code: Int!
    }

    type SalePublication {
        sale_code: Int!
        publication_code: Int!
    }

    type PoetPoem {
        poet_code: Int
        first_name: String
        surname: String
        poem_code: Int
        poem_title: String
        poem_contents: String
    }

    type SaleCustomer {
        sale_code: Int
        date: String
        amount: Float
        customer_code: Int
        first_name: String
        surname: String
    }

    type PublicationPoem {
        publication_code: Int
        title: String
        price: Float
        poem_code: Int
        poem_title: String
    }

    type Query {
        poets: [Poet]
        poet(poet_code: Int!): Poet

        customers: [Customer]
        customer(customer_code: Int!): Customer

        publications: [Publication]
        publication(publication_code: Int!): Publication

        poems: [Poem]
        poem(poem_code: Int!): Poem

        sales: [Sale]
        sale(sale_code: Int!): Sale

        poemPublications: [PoemPublication]
        poemPublication(poem_code: Int!, publication_code: Int!): PoemPublication

        salePublications: [SalePublication]
        salePublication(sale_code: Int!, publication_code: Int!): SalePublication

        poetPoems: [PoetPoem]
        saleCustomers: [SaleCustomer]
        publicationPoems: [PublicationPoem]
    }

    type Mutation {
        addPoet(
            poet_code: Int!,
            first_name: String!,
            surname: String!,
            address: String,
            postcode: String,
            telephone_number: String
        ): Poet!

        updatePoet(
            poet_code: Int!,
            first_name: String,
            surname: String,
            address: String,
            postcode: String,
            telephone_number: String
        ): Poet!

        deletePoet(
            poet_code: Int!
        ): String!


        addCustomer(
            customer_code: Int!,
            first_name: String!,
            surname: String!,
            address: String,
            postcode: String,
            telephone_number: String
        ): Customer!

        updateCustomer(
            customer_code: Int!,
            first_name: String,
            surname: String,
            address: String,
            postcode: String,
            telephone_number: String
        ): Customer!

        deleteCustomer(
            customer_code: Int!
        ): String!


        addPublication(
            publication_code: Int!,
            title: String!,
            price: Float!
        ): Publication!

        updatePublication(
            publication_code: Int!,
            title: String,
            price: Float
        ): Publication!

        deletePublication(
            publication_code: Int!
        ): String!


        addPoem(
            poem_code: Int!,
            poem_title: String!,
            poem_contents: String,
            poet_code: Int!
        ): Poem!

        updatePoem(
            poem_code: Int!,
            poem_title: String,
            poem_contents: String,
            poet_code: Int
        ): Poem!

        deletePoem(
            poem_code: Int!
        ): String!


        addSale(
            sale_code: Int!,
            date: String!,
            amount: Float!,
            customer_code: Int!
        ): Sale!

        updateSale(
            sale_code: Int!,
            date: String,
            amount: Float,
            customer_code: Int
        ): Sale!

        deleteSale(
            sale_code: Int!
        ): String!


        addPoemPublication(
            poem_code: Int!,
            publication_code: Int!
        ): PoemPublication!

        updatePoemPublication(
            poem_code: Int!,
            publication_code: Int!,
            new_poem_code: Int,
            new_publication_code: Int
        ): PoemPublication!

        deletePoemPublication(
            poem_code: Int!,
            publication_code: Int!
        ): String!


        addSalePublication(
            sale_code: Int!,
            publication_code: Int!
        ): SalePublication!

        updateSalePublication(
            sale_code: Int!,
            publication_code: Int!,
            new_sale_code: Int,
            new_publication_code: Int
        ): SalePublication!

        deleteSalePublication(
            sale_code: Int!,
            publication_code: Int!
        ): String!
    }
`;

module.exports = typeDefs;