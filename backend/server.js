
const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
const path = require('path')

require('dotenv').config({
  path: path.join(__dirname, '.env')
})

const app = express()

app.use(cors())
app.use(express.json())

// Appliance Schema
const applianceSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  watts: {
    type: Number,
    required: true
  },
  hours: {
    type: Number,
    required: true
  }
})

const Appliance = mongoose.model('Appliance', applianceSchema)

const billSchema = new mongoose.Schema({
  units: {
    type: Number,
    required: true
  },
  rate: {
    type: Number,
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  }
})

const Bill = mongoose.model('Bill', billSchema)

// Home route
app.get('/', (req, res) => {
  res.send('Smart Energy Monitoring System Backend is Running!')
})

// Test API
app.get('/api/test', (req, res) => {
  res.json({
    success: true,
    message: 'Backend API is working successfully!'
  })
})

// Get all appliances
app.get('/api/appliances', async (req, res) => {
  try {
    const appliances = await Appliance.find()
    res.json(appliances)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Add appliance
app.post('/api/appliances', async (req, res) => {
  try {
    const appliance = new Appliance(req.body)
    const savedAppliance = await appliance.save()
    res.status(201).json(savedAppliance)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// Delete appliance
app.delete('/api/appliances/:id', async (req, res) => {
  try {
    const deletedAppliance = await Appliance.findByIdAndDelete(req.params.id)

    if (!deletedAppliance) {
      return res.status(404).json({ message: 'Appliance not found' })
    }

    res.json({ message: 'Appliance deleted successfully' })
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})



// Save electricity bill in MongoDB
app.post('/api/bills', async (req, res) => {
  try {
    const { units, rate, amount } = req.body

    if (
      !Number.isFinite(units) || units < 0 ||
      !Number.isFinite(rate) || rate < 0 ||
      !Number.isFinite(amount) || amount < 0
    ) {
      return res.status(400).json({
        message: 'Please enter valid bill details'
      })
    }

    const bill = new Bill({ units, rate, amount })
    const savedBill = await bill.save()

    res.status(201).json(savedBill)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get saved bill history
app.get('/api/bills', async (req, res) => {
  try {
    const bills = await Bill.find().sort({ date: -1 })
    res.json(bills)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Add sample bills for monthly comparison
app.post('/api/bills/sample', async (req, res) => {
  try {
    const sampleBills = [
      {
        units: 180,
        rate: 6,
        amount: 1080,
        date: new Date('2026-10-15T12:00:00')
      },
      {
        units: 195,
        rate: 6,
        amount: 1170,
        date: new Date('2026-11-15T12:00:00')
      }
    ]

    const savedBills = await Bill.insertMany(sampleBills)

    res.status(201).json({
      message: 'Sample bills added successfully!',
      bills: savedBills
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Connect MongoDB
 const PORT = Number(process.env.PORT) || 5000

async function startServer() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error('MONGO_URI is missing in .env')
    }

    await mongoose.connect(process.env.MONGO_URI)

    console.log('MongoDB Connected Successfully!')

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`)
    })
  } catch (error) {
    console.error('Connection Error:', error.message)
    process.exit(1)
  }
}

startServer()
