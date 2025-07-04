import Reservation from "../models/reservationModels.js";

const createReservations= async (req,res)=>{
try{
    const{name,email,phone,date,time,guests}=req.body;
    if(!name ||!email||!phone||!date||!time||!guests){
        return res.json({success:false, message:"All fields are required"})
    }
    const newReservation=new Reservation({name,email,phone,date,time,guests})
    await newReservation.save()

return res.json({ success: true, message: "Reservation created", data: newReservation });

}catch(error){
    console.log(error);
    res.json({message:error.message})
}

}
const getAllReservations= async (req,res)=>{
 try {
  const reservations = await Reservation.find();
  res.status(200).json(reservations);
} catch (error) {
  console.error("Error fetching reservations:", error.message);
  res.status(500).json({ message: "Error fetching reservations" });
}


}
const deleteReservation= async (req,res)=>{
    try{
        const {id}=req.params;
        await Reservation.findByIdAndDelete(id)
        res.json({message:"Reservation removed"})
    }catch (error){
        res.json({error:"Error deleting reservation"})
    }

}

export {createReservations,getAllReservations,deleteReservation}
