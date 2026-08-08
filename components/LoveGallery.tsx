"use client";

import { Caveat } from "next/font/google";
import { DraggableCardBody, DraggableCardContainer } from "./DraggableCards";


const handwriting = Caveat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});


const images = [
  "girl.jpg",
  "girl2.jpg",
  "girl3.jpg",
  "girl4.jpg",
  "girl5.jpg",
  "girl6.jpg",
  "girl7.jpg",
  "girl8.jpg",
  "girl9.jpg",
  "girl10.jpg",
  "girl11.jpg",
  "heart.jpg"
];


const captions = [
  "Cutie 🥰",
  "Rasmalai 😎",
  "Patootie ✨",
  "Buggu 🤍",
  "Dukariya ☀️",
  "Baccha 🪽",
  "Gulab Jamun 🌸",
  "Golu 💫",
  "Gudiyarani 👑",
  "Sweetheart 🍓",
  "Gabudi 💕",
  "Dhokli ⭐",
];


const positions = [
  // Column 1 (left)
  "top-[4%] left-[6%] rotate-[-6deg]",
  "top-[28%] left-[6%] rotate-[5deg]",
  "top-[52%] left-[6%] rotate-[-4deg]",
  "top-[76%] left-[6%] rotate-[6deg]",

  // Column 2 (center) — true center, regardless of card width
  "top-[4%] left-1/2 -translate-x-1/2 rotate-[5deg]",
  "top-[28%] left-1/2 -translate-x-1/2 rotate-[-6deg]",
  "top-[52%] left-1/2 -translate-x-1/2 rotate-[4deg]",
  "top-[76%] left-1/2 -translate-x-1/2 rotate-[-5deg]",

  // Column 3 (right)
  "top-[4%] right-[6%] rotate-[-5deg]",
  "top-[28%] right-[6%] rotate-[6deg]",
  "top-[52%] right-[6%] rotate-[-6deg]",
  "top-[76%] right-[6%] rotate-[5deg]",
];


export default function LoveGallery() {

  return (

    <DraggableCardContainer
      className="
        relative
        min-h-screen
        overflow-visible

        bg-[#d9d3c7]


        before:absolute
        before:inset-0
        before:pointer-events-none

        before:bg-[linear-gradient(rgba(120,110,90,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(120,110,90,0.12)_1px,transparent_1px)]

        before:bg-[size:40px_40px]


        after:absolute
        after:inset-0
        after:pointer-events-none

        after:bg-[radial-gradient(circle,transparent_30%,rgba(0,0,0,0.08))]
      "
    >


      {
        images.map((img,index)=>(


          <DraggableCardBody

            key={img}

            className={`
              absolute

              ${positions[index]}


              bg-white

              rounded-xl

              shadow-2xl


              p-3


              overflow-visible


              cursor-grab

              active:cursor-grabbing


              touch-none

              select-none


              z-10


              hover:scale-[1.03]
            `}

          >


            <div className="relative overflow-visible">


              <img

                src={`/ref/${img}`}

                alt={img}

                draggable={false}

                className="
                  h-56
                  w-56

                  rounded-lg

                  object-cover


                  pointer-events-none

                  select-none
                "

              />



              {/* floating heart */}

              <div

                className="
                  absolute

                  -top-7
                  -right-7


                  text-5xl


                  z-50


                  pointer-events-none


                  drop-shadow-md
                "

              >

                ❤️

              </div>




              {/* handwritten caption */}

              <p

                className={`
                  mt-3

                  text-center


                  text-neutral-700


                  text-3xl


                  font-semibold


                  ${handwriting.className}


                  pointer-events-none
                `}

              >

                {captions[index]}

              </p>


            </div>


          </DraggableCardBody>


        ))
      }




      {/* background doodles */}


      <div
        className="
          absolute
          top-20
          left-20

          text-5xl

          opacity-30

          pointer-events-none
        "
      >
        ✿
      </div>


      <div
        className="
          absolute
          bottom-20
          right-20

          text-5xl

          opacity-30

          pointer-events-none
        "
      >
        ♡
      </div>


      <div
        className="
          absolute
          top-[45%]
          right-[5%]

          text-4xl

          opacity-30

          pointer-events-none
        "
      >
        ✨
      </div>


    </DraggableCardContainer>

  );
}