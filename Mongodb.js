
db.createCollection("users")
db.createCollection("codekata")
db.createCollection("attendance")
db.createCollection("topics")
db.createCollection("tasks")
db.createCollection("company_drives")
db.createCollection("mentors")

db.users.insertMany([
{_id:1,name:"meenu",mentorId:101},
{_id:2,name:"Ravi",mentorId:101},
{_id:3,name:"Kumar",mentorId:102}
])

db.codekata.insertMany([
{userId:1, problemsSolved:50},
{userId:2, problemsSolved:70},
{userId:3, problemsSolved:40}
])

db.attendance.insertMany([
{userId:1,date:new Date("2020-10-16"),status:"absent"},
{userId:2,date:new Date("2020-10-16"),status:"present"},
{userId:3,date:new Date("2020-10-20"),status:"absent"}
])

db.topics.insertMany([
{topic:"HTML",date:new Date("2020-10-05")},
{topic:"MongoDB",date:new Date("2020-10-18")},
{topic:"React",date:new Date("2020-11-01")}
])

db.tasks.insertMany([
{
 task:"HTML Task",
 date:new Date("2020-10-06"),
 submissions:[
   {userId:1,submitted:true},
   {userId:2,submitted:false}
 ]
},
{
 task:"MongoDB Task",
 date:new Date("2020-10-20"),
 submissions:[
   {userId:1,submitted:false},
   {userId:3,submitted:false}
 ]
}
])

db.company_drives.insertMany([
{
 company:"TCS",
 driveDate:new Date("2020-10-18"),
 studentsAppeared:[1,2]
},
{
 company:"Infosys",
 driveDate:new Date("2020-10-25"),
 studentsAppeared:[2,3]
}
])

db.mentors.insertMany([
{_id:101,name:"Rahul",mentees:[1,2]},
{_id:102,name:"Priya",mentees:[3]}
])

db.topics.find({
 date:{
  $gte:new Date("2020-10-01"),
  $lte:new Date("2020-10-31")
 }
})

db.tasks.find({
 date:{
  $gte:new Date("2020-10-01"),
  $lte:new Date("2020-10-31")
 }
})

db.company_drives.find({
 driveDate:{
  $gte:new Date("2020-10-15"),
  $lte:new Date("2020-10-31")
 }
})

db.company_drives.aggregate([
{
 $lookup:{
   from:"users",
   localField:"studentsAppeared",
   foreignField:"_id",
   as:"students"
 }
}
])

db.codekata.aggregate([
{
 $group:{
   _id:"$userId",
   totalSolved:{$sum:"$problemsSolved"}
 }
}
])

db.mentors.aggregate([
{
 $project:{
   name:1,
   count:{$size:"$mentees"}
 }
},
{
 $match:{count:{$gt:15}}
}
])

db.attendance.aggregate([
{
 $match:{
   status:"absent",
   date:{
     $gte:new Date("2020-10-15"),
     $lte:new Date("2020-10-31")
   }
 }
},
{
 $lookup:{
   from:"tasks",
   localField:"userId",
   foreignField:"submissions.userId",
   as:"taskData"
 }
},
{
 $count:"absentAndNotSubmitted"
}
])


$size: "$mentees"



db.mentors.aggregate([
{
  $project:{
    name:1,
    menteeCount:{
      $size:{ $ifNull:["$mentees", []] }
    }
  }
},
{
  $match:{ menteeCount:{ $gt:15 } }
}
])



db.mentors.find({ mentees: { $exists:false } })



db.mentors.updateMany(
  { mentees:{ $exists:false } },
  { $set:{ mentees:[] } }
)



{ mentees: [] }

NOT

{ }

Because:

$size

$push

$lookup

$unwind


db.mentors.aggregate([
{
  $project:{
    name:1,
    menteeCount:{
      $size:{ $ifNull:["$mentees", []] }
    }
  }
},
{
  $match:{ menteeCount:{ $gt:15 } }
}
])

