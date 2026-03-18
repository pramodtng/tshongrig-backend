'use strict';

/**
 * category controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

const forceBlogsPopulate = (ctx) => {
  if (!ctx) return;
  if (ctx.query && Object.prototype.hasOwnProperty.call(ctx.query, 'pLevel')) {
    delete ctx.query.pLevel;
  }
  ctx.query = ctx.query || {};
  ctx.query.populate = { blogs: { populate: ['images', 'category'] } };
};

module.exports = createCoreController('api::category.category', () => ({
  async find(ctx) {
    forceBlogsPopulate(ctx);
    return await super.find(ctx);
  },
  async findOne(ctx) {
    forceBlogsPopulate(ctx);
    return await super.findOne(ctx);
  },
}));
