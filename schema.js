const Joi = require("joi");

let listingSchema=Joi.object({
    title:Joi.string().required(),
    description:Joi.string().required(),
    price:Joi.number().required().min(0),
    image:Joi.object({
        url:Joi.string().allow("")
    }),
    location:Joi.string().required(),
    country:Joi.string().required()

});

let revSchema=Joi.object({
    rating:Joi.number().min(1).max(5),
    comment:Joi.string().required()
});

module.exports={listingSchema,revSchema};