"use client";

import { useState } from "react";

export default function Home() {

const [showPlan,setShowPlan]=
useState(false);

const [showGym,setShowGym]=
useState(false);

const [showWorkout,setShowWorkout]=
useState(false);

const [showUpper,setShowUpper]=
useState(false);

const [showLower,setShowLower]=
useState(false);

const [isExpert,setIsExpert]=
useState(false);

const [completed,setCompleted]=
useState(0);

const [gender,setGender]=
useState("");

const [height,setHeight]=
useState("");

const [weight,setWeight]=
useState("");

const [showDiet,setShowDiet]=
useState(false);

return(

<div className="ai-container">

<h1 className="main-title">
AI Productivity Planner
</h1>

<p className="subtitle mt-4">
Create your smart daily routine
</p>

<div className="mt-8">

<input
placeholder="Give me best productive plan..."
className="
border
p-3
w-full
rounded-lg"
/>

<button

className="
bg-blue-500
text-white
px-6
py-3
rounded-lg
mt-4
"

onClick={()=>
setShowPlan(true)
}

>

Generate Plan

</button>

{showPlan && (

<div
className="
mt-8
border
p-5
rounded-lg
"
>

<h2 className="font-bold text-xl">
Today's Productivity Plan
</h2>

<div className="mt-4">

<label className="block">
<input
type="checkbox"
onChange={()=>setCompleted(prev=>prev+1)}
/>

🌅 6:00 AM - Wake Up
</label>

<label className="block mt-2">
<input
type="checkbox"
onChange={()=>setCompleted(prev=>prev+1)}
/>

🚿 6:30 AM - Bath
</label>

<label
className="
flex
items-center
justify-between
mt-4
"
>

<div
className="
flex
items-center
gap-2
"
>

<span>🏋️</span>

<button
onClick={()=>
setShowGym(true)
}

className="
text-blue-400
bg-transparent
p-0
m-0
"

>

7:00 AM - Gym

</button>

</div>

<input
type="checkbox"
onChange={()=>
setCompleted(prev=>prev+1)
}
/>

</label>

<label className="block mt-2">
<input
type="checkbox"
onChange={()=>setCompleted(prev=>prev+1)}
/>

🍳 8:30 AM - Breakfast
</label>

<label className="block mt-2">
<input
type="checkbox"
onChange={()=>setCompleted(prev=>prev+1)}
/>

💻 9:00 AM - Work
</label>

<label className="block mt-2">
<input
type="checkbox"
onChange={()=>setCompleted(prev=>prev+1)}
/>

🍽️ 1:00 PM - Lunch
</label>

<label className="block mt-2">
<input
type="checkbox"
onChange={()=>setCompleted(prev=>prev+1)}
/>

📚 6:00 PM - Study
</label>

</div>

{completed>=7 && (

<div
className="
mt-8
text-center
border
p-6
rounded-xl
bg-yellow-100
"
>

<h1 className="text-3xl">
🎉🎈 CONGRATULATIONS 🎈🎉
</h1>

<p className="mt-4">
You completed today's productivity plan 🔥
</p>

<div className="text-5xl mt-4">
🎊 🎈 🎉 ✨ 🎊
</div>

</div>

)}

</div>

)}

{/* Choose Level */}

{showGym && (

<div
className="
border
p-5
rounded-lg
mt-5
"
>

<h2 className="font-bold text-xl">

Choose Level

</h2>

<div className="mt-3">

<button

onClick={()=>{
setShowWorkout(true);
setIsExpert(false);

setShowUpper(false);
setShowLower(false);
}}

className="purple-btn mr-2"

>

Beginner

</button>

<button

onClick={()=>{
setShowWorkout(true);
setIsExpert(true);

setShowUpper(false);
setShowLower(false);
}}


className="red-btn"

>

Expert

</button>

</div>

</div>

)}


{/* Workout Choice */}

{showWorkout && (

<div
className="
border
p-5
rounded-lg
mt-5
"
>

<h2 className="font-bold text-xl">

Choose Workout

</h2>

<button

onClick={()=>{
setShowUpper(true);
setShowLower(false);
}}

className="blue-btn mr-2 mt-3"
>

Upper Body

</button>

<button

onClick={()=>{
console.log("Lower clicked");

setShowLower(true);

setShowUpper(false);

}}

className="green-btn mt-3"
>

Lower Body

</button>

</div>

)}

{/* Upper Body Plan */}

{showUpper===true && (

<div
className="
border
p-5
rounded-lg
mt-5
"
>

<h2 className="font-bold text-xl">

{isExpert
? "Upper Body Expert Plan"
: "Upper Body Beginner Plan"}

</h2>

{isExpert ? (

<>

<p className="mt-3">
💪 Bench Press : 5 × 15
</p>

<p>
🏋️ Pull Ups : 5 × 12
</p>

<p>
🔥 Military Press : 5 × 10
</p>

<p>
💥 Tricep Pushdown : 5 × 15
</p>

</>

) : (

<>

<p className="mt-3">
💪 Push Ups : 3 × 10
</p>

<p>
🏋️ Dumbbell Press : 3 × 12
</p>

<p>
🔥 Shoulder Press : 3 × 10
</p>

<p>
💥 Tricep Dips : 3 × 8
</p>

</>

)}

{/* Fitness Details */}

{showGym && (

<div
className="
border
p-5
rounded-lg
mt-5
"
>

<h2 className="font-bold text-xl">

Fitness Details

</h2>

<select

className="
border
p-2
w-full
mt-3
rounded
"

onChange={(e)=>
setGender(e.target.value)
}

>

<option>

Select Gender

</option>

<option>

Male

</option>

<option>

Female

</option>

</select>

<input

placeholder="Height (cm)"

className="
border
p-2
w-full
mt-3
rounded
"

onChange={(e)=>
setHeight(e.target.value)
}

/>

<input

placeholder="Weight (kg)"

className="
border
p-2
w-full
mt-3
rounded
"

onChange={(e)=>
setWeight(e.target.value)
}

/>

<button

onClick={()=>
setShowDiet(true)
}

className="
bg-orange-500
text-white
px-5
py-2
mt-4
rounded
"

>

Generate Diet Plan

</button>

</div>

)}

{/* Diet Plan */}

{showDiet && (

<div
className="
border
p-5
rounded-lg
mt-5
bg-green-50
"
>

<h2 className="font-bold text-2xl">

Daily Nutrition Plan

</h2>

<p className="mt-4">
👤 Gender : {gender}
</p>

<p>
📏 Height : {height} cm
</p>

<p>
⚖️ Weight : {weight} kg
</p>

<hr className="my-4"/>

<p>
🍗 Protein : 90g
</p>

<p>
🍚 Carbs : 250g
</p>

<p>
🥗 Fiber : 35g
</p>

<p>
💧 Water : 3L
</p>

<p>
🔥 Calories : 2200
</p>

<hr className="my-4"/>

<h2 className="font-bold">

Breakfast

</h2>

<p>
🥚 Eggs + Banana + Oats
</p>

<h2 className="font-bold mt-4">

Lunch

</h2>

<p>
🍗 Chicken + Rice + Vegetables
</p>

<h2 className="font-bold mt-4">

Dinner

</h2>

<p>
🥗 Paneer + Salad + Fruits
</p>

</div>

)}
<p>
🧘 Stretch : 5 mins
</p>

</div>

)}


{/* Lower Body Plan */}

{showLower && (

<div
className="
border
p-5
rounded-lg
mt-5
"
>

<h2 className="font-bold text-xl">

{isExpert
? "Lower Body Expert Plan"
: "Lower Body Beginner Plan"}

</h2>

{isExpert ? (

<>

<p className="mt-3">
🏋️ Barbell Squats : 5 × 15
</p>

<p>
🔥 Deadlifts : 5 × 12
</p>

<p>
💥 Bulgarian Split Squats : 5 × 10
</p>

<p>
🦵 Leg Extensions : 5 × 15
</p>

</>

) : (

<>

<p className="mt-3">
🦵 Squats : 3 × 15
</p>

<p>
🏃 Lunges : 3 × 10
</p>

<p>
🔥 Leg Press : 3 × 12
</p>

<p>
💥 Calf Raises : 3 × 15
</p>

</>

)}

{/* Fitness Details */}

{showGym && (

<div
className="
border
p-5
rounded-lg
mt-5
"
>

<h2 className="font-bold text-xl">

Fitness Details

</h2>

<select

className="
border
p-2
w-full
mt-3
rounded
"

onChange={(e)=>
setGender(e.target.value)
}

>

<option>

Select Gender

</option>

<option>

Male

</option>

<option>

Female

</option>

</select>

<input

placeholder="Height (cm)"

className="
border
p-2
w-full
mt-3
rounded
"

onChange={(e)=>
setHeight(e.target.value)
}

/>

<input

placeholder="Weight (kg)"

className="
border
p-2
w-full
mt-3
rounded
"

onChange={(e)=>
setWeight(e.target.value)
}

/>

<button

onClick={()=>
setShowDiet(true)
}

className="
bg-orange-500
text-white
px-5
py-2
mt-4
rounded
"

>

Generate Diet Plan

</button>

</div>

)}

{/* Diet Plan */}

{showDiet && (

<div
className="
border
p-5
rounded-lg
mt-5
bg-green-50
"
>

<h2 className="font-bold text-2xl">

Daily Nutrition Plan

</h2>

<p className="mt-4">
👤 Gender : {gender}
</p>

<p>
📏 Height : {height} cm
</p>

<p>
⚖️ Weight : {weight} kg
</p>

<hr className="my-4"/>

<p>
🍗 Protein : 90g
</p>

<p>
🍚 Carbs : 250g
</p>

<p>
🥗 Fiber : 35g
</p>

<p>
💧 Water : 3L
</p>

<p>
🔥 Calories : 2200
</p>

<hr className="my-4"/>

<h2 className="font-bold">

Breakfast

</h2>

<p>
🥚 Eggs + Banana + Oats
</p>

<h2 className="font-bold mt-4">

Lunch

</h2>

<p>
🍗 Chicken + Rice + Vegetables
</p>

<h2 className="font-bold mt-4">

Dinner

</h2>

<p>
🥗 Paneer + Salad + Fruits
</p>

</div>

)}

<p>
🧘 Stretch : 5 mins
</p>

</div>

)}

</div>

</div>

);

}