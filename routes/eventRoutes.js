import express from 'express';
import Event from '../models/Event.js';
import Profile from '../models/Profile.js';


const router = express.Router();

// Get all the events for a specific profile
router.get('/profile/:profileId', async (req, res) => {
    try{
        const {profileId} = req.params;
        const events = await Event.find({profiles: profileId})
        .populate('profiles', 'name timezone')
        .sort({startDateTime: 1});
       res.json(events);
    }catch(err){
        res.status(500).json({error: err.message});
    }
});


// get all the events
router.get('/', async (req, res) => {
    try{
        const events = await Event.find()
        .populate('profiles', 'name timezone')
        .sort({startDateTime: 1});
       res.json(events);
    }catch(err){
        res.status(500).json({error: err.message});
    }
});

// Create a new Event
router.post('/', async(req, res) => {
    try{
        const {profiles, timezone, startDateTime, endDateTime} = req.body;

        if(new Date(endDateTime) <= new Date(startDateTime)){
            return res.status(400).json({error: 'End date/time must be after start date/time'});
        }

        if(new Date(endDateTime) < new Date()){
            return res.status(400).json({error: 'End date/time cannot be in the past' });
        }

        const event = new Event({
            profiles,
            timezone,
            startDateTime: new Date(startDateTime),
            endDateTime: new Date(endDateTime)
        })

        await event.save();
        const populatedEvent = await Event.findById(event._id)
        .populate('profiles', 'name timezone');
        res.status(201).json(populatedEvent);
    }catch(err){
        res.status(400).json({error: err.message});
    }
})


// Update an event
router.put('/:id', async (req, res) => {
    try{
        const {profiles, timezone, startDateTime, endDateTime} = req.body;

         // Validate end date is after start date
        if (new Date(endDateTime) <= new Date(startDateTime)) {
        return res.status(400).json({ error: 'End date/time must be after start date/time' });
       }

       const event = await Event.findById(req.params.id);
       if(!event){
           return res.status(404).json({ error: 'Event not found' });
       }

       event.profiles = profiles;
       event.timezone = timezone;
       event.startDateTime = new Date(startDateTime);
       event.endDateTime = new Date(endDateTime);
       event.updatedAt = new Date();

       await event.save();
       const populatedEvent = await Event.findById(event._id)
       .populate('profiles', 'name timezone');
       res.json(populatedEvent);
    }catch(err){
        res.status(400).json({ error: error.message });
    }
});

// Get event by ID
router.get('/:id', async (req, res) => {
    try {
      const event = await Event.findById(req.params.id)
        .populate('profiles', 'name timezone');
      if (!event) {
        return res.status(404).json({ error: 'Event not found' });
      }
      res.json(event);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  
  export default router;