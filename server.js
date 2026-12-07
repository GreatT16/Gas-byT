const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/gasfinder')
  .then(()=>console.log('Mongo Connected'))
  .catch(e=>console.log('Mongo Error', e.message));

const Company = mongoose.model('Company', {
  name: String, town: String, county: String,
  phone: String, prices: Object, delivery: String
});

app.get('/', (req,res)=>res.send('GasFinder Backend is LIVE 🔥'));
app.get('/api/companies', async (req,res)=>{
  try{ res.json(await Company.find()); } catch(e){ res.json([]); }
});
app.post('/api/companies', async (req,res)=>{
  const c = new Company(req.body); await c.save(); res.json(c);
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, ()=>console.log('Running on '+PORT));
