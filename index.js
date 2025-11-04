const express = require("express");
const app = express();

const cors = require("cors");
const corsOptions = {
  origin: "*",
  credentials: true,
  optionSuccessStatus: 200,
};

const {initiallizeDatabase} = require("./db/db.connect");
const Hotel = require("./models/hotels.models");

app.use(cors(corsOptions));
app.use(express.json())

initiallizeDatabase()

//qs-1
async function readAllHotels(){
    try {
        const hotel = await Hotel.find();
        return hotel;
    } catch (error) {
        throw error;
    }
}
app.get("/hotels",async(req,res)=>{
    try {
        const hotel = await readAllHotels();
        if(hotel.length != 0){
            res.json(hotel);
        }else{
            res.status(404).json({error:"Hotel not found"})
        }
    } catch (error) {
        res.status(500).json({error:"Failed to fetch Hotel "})
    }
})

//qs-2
async function readByHotelName(hotelName){
    try {
        const hotel = await Hotel.find({name:hotelName});
        return hotel;
    } catch (error) {
        throw error;
    }
}
app.get("/hotels/:hotelName",async(req,res)=>{
    try {
        const hotel = await readByHotelName(req.params.hotelName);
        if(hotel){
            res.json(hotel);
        }else{
            res.status(404).json({error:"Hotel not found"})   
        }
    } catch (error) {
        res.status(500).json({error:"Failed to fetch Hotel "})
    }
})

//qs-3
async function readByPhone(mobile){
    try {
        const hotel = await Hotel.find({phoneNumber: mobile});
        return hotel;
    } catch (error) {
        throw error
    }
}
app.get("/hotels/directory/:phoneNumber",async(req,res)=>{
    try {
        const hotel = await readByPhone(req.params.phoneNumber);
        if(hotel){
            res.json(hotel)
        }else{
            res.status(404).json({error:"Hotel not found"})  
        }
    } catch (error) {
        res.status(500).json({error:"Failed to fetch Hotel "})
    }
})

//qs-4
async function readByRating(rating){
    try {
        const hotel = await Hotel.find({rating: rating})
        return hotel;
    } catch (error) {
        throw error
    }
}
app.get("/hotels/rating/:hotelRating",async(req,res)=>{
    try {
        const hotel = await readByRating(req.params.hotelRating);
        if(hotel){
            res.json(hotel)
        }else{
            res.status(404).json({error:"Hotel not found"})    
        }
    } catch (error) {
        res.status(500).json({error:"Failed to fetch Hotel "})
    }
})

//qs-5
async function readByCat(cat){
    try {
        const hotel = await Hotel.find({category: cat});
        return hotel;
    } catch (error) {
        throw error
    }
}
app.get("/hotels/category/:hotelCategory",async(req,res)=>{
    try {
        const hotel = await readByCat(req.params.hotelCategory);
        if(hotel){
            res.json(hotel)
        }
        else{
            res.status(404).json({error:"Hotel not found"})  
        }
    } catch (error) {
        res.status(500).json({error:"Failed to fetch Hotel "})
    }
})

//----------------------------------------BE4.2_HW2----------------------------------------//
//Create an API with route "/hotels" to create a new hotel data in the Database. Test your API with Postman.
async function createHotel(newHotel){
    try {
        const hotel = await Hotel(newHotel);
        const saveHotel = hotel.save();
        return saveHotel;
    } catch (error) {
        throw error;
    }
}
app.post("/hotels",async(req,res)=>{
    try {
        const savedHotel = await createHotel(req.body);
        res.status(201).json({message:"Hotel added successfully", hotel: savedHotel});
    } catch (error) {
        res.status(500).json({error:"Failed to add hotel"})
    }
})

//----------------------------------------BE4.3_HW2----------------------------------------//
//Create an API with route "/hotels/:hotelId" to delete a hotel data by their ID in the Database.
//Test your API with Postman.

async function deleteHotel(hotelId){
    try {
        const deleteHtl = await Hotel.findByIdAndDelete(hotelId);
        return deleteHtl;
    } catch (error) {
        throw error;
    }
}
app.delete("/hotels/:hotelId",async(req,res)=>{
    try {
        const deletedHotel = await deleteHotel(req.params.hotelId);
        if(deletedHotel){
            res.status(200).json({message:"hotel successfully deleted"})
        }
    } catch (error) {
        res.status(500).json({error:"Failed to delete hotel"})
    }
})

//----------------------------------------BE4.4_HW2(update)----------------------------------------//
async function updateHotel(hotelId,dataToUpdate){
    try {
        const updateHtl = await Hotel.findByIdAndUpdate(hotelId,dataToUpdate,{new:true})
        return updateHtl;
    } catch (error) {
        console.log(error);
    }
}
app.post("/hotels/:hotelId",async(req,res)=>{
    try {
        const updatedHotel = await updateHotel(req.params.hotelId,req.body);
        if(updatedHotel){
            res.status(200).json({message:"hotel update successfully",updatedHotel:updatedHotel});
        }else{
            res.status(404).json({error:"hotel not found"})
        }
    } catch (error) {
        res.status(500).json({error:"failed to update hotel"})
    }
})

const PORT = 3000;
app.listen(PORT,()=>{
    console.log(`Server is running on ${PORT}`)
})