const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: [true, 'Product name is required']
  },
  price: { 
    type: Number, 
    required: [true, 'Price is required'],
    min: [0, 'Price must be positive']
  },
  description: { 
    type: String, 
    maxlength: [500, 'Description too long']
  },
  image: { 
    type: String, 
    default: 'https://via.placeholder.com/300x300/007bff/ffffff?text=No+Image'
  },
  category: { 
    type: String, 
    default: 'General'
  },
  
  stock: { 
    type: Number, 
    default: 0,
    min: 0
  },
},{
    timestamps: true
});

module.exports = mongoose.model('Product', productSchema);
