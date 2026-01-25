'use client';

import { useState, useEffect } from 'react';

import { useMusic } from './music-context';


type PageType = 1 | 2 | 3 | 4 | 5;

interface PageState {
  currentPage: PageType;
  declinedOnce: { [key in PageType]?: boolean };
}

const GifSticker = ({ src, className = '', alt }: { src: string; className?: string; alt: string }) => (
  <img
    src={src || "/placeholder.svg"}
    alt={alt}
    className={`pointer-events-none select-none ${className}`}
    style={{ imageRendering: 'auto' }}
  />
);

const FloatingHearts = ({ count = 8 }: { count?: number }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {[...Array(count)].map((_, i) => (
        <div
          key={i}
          className="absolute text-pink-400 text-2xl"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animation: `float ${4 + Math.random() * 3}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 2}s`,
            opacity: 0.4,
          }}
        >
          💖
        </div>
      ))}
    </div>
  );
};


const FloatingSparkles = ({ count = 12 }: { count?: number }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {[...Array(count)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-pink-300 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animation: `twinkle ${2 + Math.random() * 2}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 2}s`,
            boxShadow: '0 0 8px rgba(244, 114, 182, 0.6)',
            opacity: 0.5,
          }}
        />
      ))}
    </div>
  );
};


const Page1 = ({ onYes, onNo }: { onYes: () => void; onNo: () => void }) => {
  const [declined, setDeclined] = useState(false);
    const { playMusic } = useMusic();


  const handleNo = () => {
    setDeclined(true);
    setTimeout(() => setDeclined(false), 3000);
  };

  return (
    <div className="min-h-screen w-full overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex flex-col items-center justify-center relative px-4 py-8">
      <FloatingHearts count={6} />
      <FloatingSparkles count={10} />

     <div className="relative z-10 flex flex-col items-center max-w-lg text-sm md:text-base">

        {/* Large GIF at top */}
        <div className="pointer-events-none z-20 w-48 h-48 mb-8 flex-shrink-0">
          <GifSticker
            src="/gifs/cute.gif"
            alt="cute kawaii couple animation"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="text-center">
          <div className="mb-8 animate-bounce" style={{ animationDuration: '3s' }}>
            <span className="text-5xl">👀</span>
          </div>

         <h1 className="text-lg md:text-xl font-light text-pink-100 leading-relaxed">

          <>
Heyyy <span className="text-pink-300 font-semibold">paalllllllllllllllllll 🫂</span>
<br /><br />

Okay wait 👀
<br />

Before you click anything…
<br />

I just want to say
<br />

this is not random 💗
<br />

this is me being
<br />

<span className="text-purple-300 italic">a little nervous</span> 🫣
<br />
<span className="text-pink-300 italic">a little excited</span> ✨
<br />
and very curious if you’re ready 😌
<br /><br />

Do you want to see something
<br />
<span className="text-pink-400 font-semibold">made specially for you?</span> 🫶
</>


          </h1>
          <p className="text-lg md:text-xl text-pink-200 mb-8">
         
          </p>

          {!declined ? (
            <div className="flex gap-4 justify-center flex-wrap">
              <button
  onClick={() => {
    playMusic();   // 🎵 START MUSIC
    onYes();       // 👉 GO TO NEXT PAGE
  }}
  className="px-8 py-3 bg-gradient-to-r from-pink-500 to-pink-600 text-white rounded-full font-semibold hover:shadow-lg hover:shadow-pink-500/50 transition-all transform hover:scale-105"
>
  Yes 💖
</button>

              <button
                onClick={handleNo}
                className="px-8 py-3 border border-pink-400 text-pink-300 rounded-full font-semibold hover:bg-pink-400/10 transition-all"
              >
                No 🙈
              </button>
              (Warning: might contain smiles you didn’t plan for 😌✨)
              
            </div>
          ) : (
            <div className="animate-pulse flex flex-col items-center gap-4">
              <p className="text-2xl text-pink-300">Awww please say yes 🥺👉👈</p>
              <div className="flex justify-center gap-4 mt-4">
                <div className="pointer-events-none w-16 h-16">
                  <img
                    src="https://media.tenor.com/Y1SKt6sjc6cAAAAd/hearts-floating.gif"
                    alt="floating hearts"
                    className="w-full h-full"
                  />
                </div>
                <div className="pointer-events-none w-16 h-16">
                  <img
                    src="https://media.tenor.com/Y1SKt6sjc6cAAAAd/hearts-floating.gif"
                    alt="floating hearts"
                    className="w-full h-full"
                  />
                </div>
                <div className="pointer-events-none w-16 h-16">
                  <img
                    src="https://media.tenor.com/Y1SKt6sjc6cAAAAd/hearts-floating.gif"
                    alt="floating hearts"
                    className="w-full h-full"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
          }
          50% {
            transform: translateY(-30px) translateX(15px);
          }
        }
        @keyframes twinkle {
          0%, 100% {
            opacity: 0.2;
            transform: scale(1);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.5);
          }
        }
      `}</style>
    </div>
  );
};

const Page2 = ({ onYes, onNo }: { onYes: () => void; onNo: () => void }) => {
  const [declined, setDeclined] = useState(false);

  const handleNo = () => {
    setDeclined(true);
    setTimeout(() => setDeclined(false), 3000);
  };

  return (
    <div className="min-h-screen w-full overflow-hidden bg-gradient-to-br from-slate-900 via-pink-900/30 to-slate-900 flex flex-col items-center justify-center relative px-4 py-8">
      <FloatingHearts count={8} />
      <FloatingSparkles count={12} />

      <div className="relative z-10 flex flex-col items-center max-w-lg text-sm md:text-base">

        {/* Large GIF at top */}
        <div className="pointer-events-none z-20 w-48 h-48 mb-8 flex-shrink-0">
          <GifSticker
             src="/gifs/uwu-aww.gif"
            alt="cute I love you animation"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="text-center">
          <div className="mb-6 text-5xl animate-pulse">😭</div>

         <h1 className="text-lg md:text-xl font-light text-pink-100 leading-relaxed">

            Soooorryyy 😭💗
            <br /><br />
           <>
Okay <span className="text-pink-300 font-semibold">paalllllllllllllllllll 🫂</span>
<br /><br />

I need to say this properly 🥺
<br /><br />

Your birthday was on
<br />
<span className="text-pink-400 font-semibold">14th January 🎂</span>
<br /><br />

And yes…
<br />
I’m late 😭
<br /><br />

Not because you weren’t important
<br />
never that 💔
<br /><br />

But because back then
<br />
we weren’t <span className="italic text-purple-300">this</span> connected yet
<br /><br />

And I didn’t want to do
<br />
something normal
<br />
for someone who feels
<br />
<span className="text-pink-400 font-semibold">special</span> now 🫶
<br /><br />

So this…
<br />
is me trying 💗
</>



          </h1>

          <p className="text-base md:text-lg text-pink-200 mb-6 leading-relaxed">
           <br />
            <br />
            in my own soft little way 🫶with extra love 🫶
          </p>

          <div className="mb-8 pointer-events-none w-24 h-24 mx-auto">
            <GifSticker
              src="https://media.tenor.com/Y1SKt6sjc6cAAAAd/hearts-floating.gif"
              alt="floating hearts animation"
              className="w-full h-full object-cover"
            />
          </div>

          <p className="text-lg text-pink-300 mb-8">Do you want to continue?</p>

          {!declined ? (
            <div className="flex gap-4 justify-center flex-wrap">
              <button
                onClick={onYes}
                className="px-8 py-3 bg-gradient-to-r from-pink-500 to-pink-600 text-white rounded-full font-semibold hover:shadow-lg hover:shadow-pink-500/50 transition-all transform hover:scale-105"
              >
                Yes 🥰
              </button>
              <button
                onClick={handleNo}
                className="px-8 py-3 border border-pink-400 text-pink-300 rounded-full font-semibold hover:bg-pink-400/10 transition-all"
              >
                No 😅
              </button>
            </div>
          ) : (
            <div className="animate-pulse flex flex-col items-center gap-4">
              <p className="text-2xl text-pink-300">Come onnn 😌✨ pleaseee</p>
              <div className="pointer-events-none w-20 h-20">
                <GifSticker
                  src="https://media.tenor.com/8qxp0hLJOKsAAAAC/molangi.gif"
                  alt="cute molang animation"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
          }
          50% {
            transform: translateY(-30px) translateX(15px);
          }
        }
        @keyframes twinkle {
          0%, 100% {
            opacity: 0.2;
            transform: scale(1);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.5);
          }
        }
      `}</style>
    </div>
  );
};

const Page3 = ({ onContinue }: { onContinue: () => void }) => {
  const [tapped, setTapped] = useState(false);

  const handleTap = () => {
    setTapped(true);
    setTimeout(onContinue, 600);
  };

  return (
    <div
      className="min-h-screen w-full overflow-hidden bg-gradient-to-br from-purple-900 via-slate-900 to-pink-900 flex flex-col items-center justify-center relative cursor-pointer px-4 py-8"
      onClick={handleTap}
    >
      <FloatingHearts count={12} />
      <FloatingSparkles count={15} />

      <div className={`relative z-10 flex flex-col items-center max-w-lg transition-all duration-500 ${tapped ? 'scale-95 opacity-50' : 'scale-100 opacity-100'}`}>
        {/* Large GIF at top */}
        <div className="pointer-events-none z-20 w-56 h-56 mb-8 flex-shrink-0">
          <GifSticker
             src="/gifs/peach-and-goma-cute.gif"
            alt="peach and goma sparkle animation"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="text-center">
          <div className="mb-8 text-5xl animate-bounce pointer-events-none">🎉</div>

         <h1 className="text-lg md:text-xl font-light text-pink-100 leading-relaxed">

          <>
<span className="text-pink-400 font-semibold">
Happiest Belated Birthday
</span>
<br />
<span className="text-pink-300 font-semibold">
paalllllllllllllllllll 🫂🎂
</span>
<br /><br />

Some people
<br />
take time to feel familiar
<br /><br />

And some people
<br />
feel calm
<br />
from the very beginning 🫶
<br /><br />

You were that calm
<br /><br />

From the way you talked
<br />
the way you listened
<br />
the way you were just…
<br />
<span className="italic text-purple-300">good</span>
<br /><br />

You’re the one person
<br />
I talk to every day now 💗
<br /><br />

Not out of habit
<br />
but because I <span className="text-pink-400 font-semibold">want to</span>
<br /><br />

And in just a few days
<br />
you became someone
<br />
who matters to me 🫂
<br /><br />

That’s rare,
<br />
<span className="text-pink-300 font-semibold">
paalllllllllllllllllll
</span>
</>


          </h1>

          <p className="text-base md:text-lg text-pink-200 mb-8 leading-relaxed">
           
            <br />
            you're someone very special to me 🫶
          </p>

          <div className="flex justify-center gap-2 mb-8 pointer-events-none">
            <div className="w-14 h-14">
              <GifSticker
                src="https://media.tenor.com/7nlkNhjOeYQAAAAd/peach-goma-sparkle.gif"
                alt="peach and goma sparkle"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="w-16 h-16">
              <GifSticker
                src="https://media.tenor.com/Y1SKt6sjc6cAAAAd/hearts-floating.gif"
                alt="floating hearts"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="w-14 h-14">
              <GifSticker
                src="https://media.tenor.com/7nlkNhjOeYQAAAAd/peach-goma-sparkle.gif"
                alt="peach and goma sparkle"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <p className="text-pink-300 text-lg">
            If you've read everything, tap the screen 👇
          </p>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
          }
          50% {
            transform: translateY(-30px) translateX(15px);
          }
        }
        @keyframes twinkle {
          0%, 100% {
            opacity: 0.2;
            transform: scale(1);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.5);
          }
        }
      `}</style>
    </div>
  );
};

const Page4 = ({ onYes, onNo }: { onYes: () => void; onNo: () => void }) => {
  const [declined, setDeclined] = useState(false);

  const handleNo = () => {
    setDeclined(true);
    setTimeout(() => {
      onNo();
    }, 2000);
  };

  return (
    <div className="min-h-screen w-full overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex flex-col items-center justify-center relative px-4 py-8">
      <FloatingHearts count={8} />
      <FloatingSparkles count={12} />

     <div className="relative z-10 flex flex-col items-center max-w-lg text-sm md:text-base">

        {/* Large GIF at top */}
        <div className="pointer-events-none z-20 w-48 h-48 mb-8 flex-shrink-0" style={{ animation: 'wiggle 0.5s ease-in-out infinite' }}>
          <GifSticker
             src="/gifs/cute (1).gif"
            alt="cute molang animation"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="text-center">
         <h1 className="text-lg md:text-xl font-light text-pink-100 leading-relaxed">

           <>
Okay last thing
<br />
<span className="text-pink-300 font-semibold">
paalllllllllllllllllll 🫂
</span>
<br /><br />

This isn’t really a gift 🎁
<br />
not wrapped
<br />
not fancy 😌
<br /><br />

Just something
<br />
honest
<br />
soft
<br />
and very real 💗
<br /><br />

Do you want to see it?
<br /><br />

<span className="italic text-purple-300">
(You don’t really have a choice 😌)
</span>
</>

          </h1>

          <p className="text-lg md:text-xl text-pink-300 mb-8">
           
            (Also yes, you’re already special — this is just proof 😌)
          </p>

          {!declined ? (
            <div className="flex gap-4 justify-center flex-wrap">
              <button
                onClick={onYes}
                className="px-8 py-3 bg-gradient-to-r from-pink-500 to-pink-600 text-white rounded-full font-semibold hover:shadow-lg hover:shadow-pink-500/50 transition-all transform hover:scale-105"
              >
                Yes 😍
              </button>
              <button
                onClick={handleNo}
                className="px-8 py-3 border border-pink-400 text-pink-300 rounded-full font-semibold hover:bg-pink-400/10 transition-all"
              >
                No 😝
              </button>
            </div>
          ) : (
            <div className="animate-pulse flex flex-col items-center gap-4">
              <p className="text-2xl text-pink-300">Too late 😌 you're seeing it anyway</p>
              <div className="pointer-events-none w-16 h-16">
                <GifSticker
                  src="https://media.tenor.com/Y1SKt6sjc6cAAAAd/hearts-floating.gif"
                  alt="floating hearts"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
          }
          50% {
            transform: translateY(-30px) translateX(15px);
          }
        }
        @keyframes twinkle {
          0%, 100% {
            opacity: 0.2;
            transform: scale(1);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.5);
          }
        }
        @keyframes wiggle {
          0%, 100% {
            transform: rotate(0deg);
          }
          25% {
            transform: rotate(-5deg);
          }
          75% {
            transform: rotate(5deg);
          }
        }
      `}</style>
    </div>
  );
};

const Page5 = ({ onRestart }: { onRestart: () => void }) => {
  return (
    <div className="min-h-screen w-full overflow-hidden bg-gradient-to-br from-pink-900 via-slate-900 to-purple-900 flex flex-col items-center justify-center relative px-4 py-8">
      <FloatingHearts count={10} />
      <FloatingSparkles count={15} />

      <div className="relative z-10 flex flex-col items-center max-w-lg text-sm md:text-base">

        {/* Large GIF at top */}
        <div className="pointer-events-none z-20 w-56 h-56 mb-8 flex-shrink-0">
          <GifSticker
            src="https://media.tenor.com/vT_jAqR3OkkAAAAC/kawaii-couple.gif"
            alt="cute kawaii couple animation"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="text-center">
          <div className="flex justify-center gap-3 mb-8 pointer-events-none">
            <div className="w-14 h-14">
              <GifSticker
                src="https://media.tenor.com/7nlkNhjOeYQAAAAd/peach-goma-sparkle.gif"
                alt="peach and goma sparkle"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="w-16 h-16">
              <GifSticker
                src="https://media.tenor.com/Y1SKt6sjc6cAAAAd/hearts-floating.gif"
                alt="floating hearts"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="pointer-events-none z-20 w-48 h-48 mb-8 flex-shrink-0">
              <GifSticker
                 src="/gifs/cute (1).gif"
                alt="peach and goma sparkle"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <h1 className="text-2xl md:text-4xl font-light text-pink-100 mb-8 leading-relaxed">
           <>
I’m really glad
<br />
our paths crossed
<br />
<span className="text-pink-300 font-semibold">
paalllllllllllllllllll 🫂
</span>
<br /><br />

I’m glad for
<br />
the flowers 🌸
<br />
your calm energy
<br />
and the comfort 💗
<br /><br />

Thank you
<br />
for being gentle
<br />
for being kind
<br />
for being you 🫶
<br /><br />

I hope this made you smile
<br />
even just a little ✨
<br /><br />


thankyou for your care,efforts
<br />
and time. ✨
<br /><br />

<span className="text-pink-400 font-semibold">
Happy Belated Birthday
</span>
<br />
<span className="text-pink-300 font-semibold">
paalllllllllllllllllll 🎂🫂
</span>
<br /><br />

<span className="italic text-purple-300">
from someone
who’s really happy
you exist 💖
</span>
</>
</h1>


          <p className="text-lg text-pink-300 mt-8 mb-12">Hope i'll be as special for you like you are for me🫶</p>

          <div className="flex gap-4 justify-center flex-wrap">
            <button
              onClick={onRestart}
              className="px-8 py-3 bg-gradient-to-r from-pink-500 to-pink-600 text-white rounded-full font-semibold hover:shadow-lg hover:shadow-pink-500/50 transition-all transform hover:scale-105"
            >
              Yes, see it again 🔁
            </button>
            <button
              className="px-8 py-3 border border-pink-400 text-pink-300 rounded-full font-semibold hover:bg-pink-400/10 transition-all"
            >
              No, I'm done 😊
            </button>
          </div>
        </div>
      </div>
      
      

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
          }
          50% {
            transform: translateY(-30px) translateX(15px);
          }
        }
        @keyframes twinkle {
          0%, 100% {
            opacity: 0.2;
            transform: scale(1);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.5);
          }
        }
      `}</style>
    </div>
  );
};

export default function BirthdayExperience() {
  const [state, setState] = useState<PageState>({
    currentPage: 1,
    declinedOnce: {},
  });

   useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [state.currentPage]);

  const goToPage = (page: PageType) => {
    setState((prev) => ({ ...prev, currentPage: page }));
  };

  const markDeclined = (page: PageType) => {
    setState((prev) => ({
      ...prev,
      declinedOnce: { ...prev.declinedOnce, [page]: true },
    }));
  };

  const restart = () => {
    setState({ currentPage: 1, declinedOnce: {} });
  };

  return (
    <div className="overflow-hidden">
      {state.currentPage === 1 && (
        <Page1
          onYes={() => goToPage(2)}
          onNo={() => markDeclined(1)}
        />
      )}
      {state.currentPage === 2 && (
        <Page2
          onYes={() => goToPage(3)}
          onNo={() => markDeclined(2)}
        />
      )}
      {state.currentPage === 3 && (
        <Page3 onContinue={() => goToPage(4)} />
      )}
      {state.currentPage === 4 && (
        <Page4
          onYes={() => goToPage(5)}
          onNo={() => goToPage(5)}
        />
      )}
      {state.currentPage === 5 && <Page5 onRestart={restart} />}
    </div>
  );
}
