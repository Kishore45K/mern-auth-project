const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Register a new user
exports.register = async (req,res) => {
    const { name, email, password } = req.body;

    try {
        const existingUser = await User.findOne({ email });
        if(existingUser) {
            return res.status(400).json({ message : 'User already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            name,
            email,
            password : hashedPassword
        });
        await newUser.save();
        res.status(201).json({ message : 'User registered successfully' });
    }catch(error){
        res.status(500).json({ message : 'Server error' });
    }
};

// Login user
exports.login = async (req,res) => {
    const { email, password } = req.body
    const user = await User.findOne({ email });

    if(!user){
        res.status(400).json({ message : 'User Not Found' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if(!isMatch){
        res.status(400).json({ message : 'Invalid Password' });
    }

    const token = jwt.sign(
        { id : user._id },
        process.env.JWT_SECRET,
        { expiresIn : '1d' }
    );

    res.json({
        token,
        user
    });
};
