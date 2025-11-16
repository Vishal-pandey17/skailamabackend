import express from 'express';
import Profile from '../models/Profile.js';

const router = express.Router();

// Get all Profiles
router.get('/', async(req, res) => {
    try{
        const profiles = await Profile.find().select('name timezone createdAt').sort({ createdAt: -1 });
        res.json(profiles);
    }catch(error){
        res.status(500).json({error: error.message});
    }
});

// Get single profile by ID
router.get('/:id', async(req, res) => {
    try{
        const profile = await Profile.findById(req.params.id).select('name timezone createdAt');
        if(!profile){
            return res.status(404).json({error: 'Profile not found'});
        }
        res.json(profile);
    }catch(error){
        res.status(500).json({error: error.message});
    }
});

// Create a new Profile
router.post('/', async(req, res) => {
    try{
        const {name, timezone} = req.body;
        const profile = new Profile({
            name, 
            timezone: timezone || 'UTC'
        });
        await profile.save();
        // Explicitly return with timezone
        res.status(201).json({
            _id: profile._id,
            name: profile.name,
            timezone: profile.timezone,
            createdAt: profile.createdAt
        });
    }catch(error){
        res.status(400).json({error: error.message});
    }
});

// Update profile timezone
router.put('/:id', async (req, res) => {
    try{
        const {timezone} = req.body;
        const profile = await Profile.findByIdAndUpdate(
            req.params.id,
            {timezone: timezone || 'UTC'},
            {new: true}
        ).select('name timezone createdAt');
        if(!profile){
            return res.status(404).json({error: 'Profile not found'});
        }
        res.json(profile);
    }catch(error){
        res.status(400).json({error: error.message});
    }
});

export default router;