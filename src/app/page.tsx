// app/page.tsx
import Link from "next/link";
import { Poppins } from "next/font/google";
import { Metadata } from "next";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

export const metadata: Metadata = {
  title:
    "Know Your Besties - Free Friendship Quiz Maker | Test How Well Your Best Friend Knows You",
  description:
    "Create personalized quiz questions for your best friend in Hindi & English. Discover hidden thoughts, strengthen bonds, and have fun conversations. Free friendship test maker with instant results.",
  keywords: [
    "bestie quiz maker",
    "friendship test free",
    "best friend quiz questions",
    "how well does your friend know you",
    "friendship quiz hindi english",
    "personal questions for friends",
    "bestie test online",
    "friend quiz generator",
  ],
  openGraph: {
    title: "Know Your Besties - Free Friendship Quiz Maker",
    description:
      "Create personalized quiz questions for your best friend. Discover how well they know you with our free friendship test maker.",
    url: baseUrl,
    images: [
      {
        url: `${baseUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Know Your Besties - Create quiz questions for your best friend",
      },
    ],
  },
  alternates: {
    canonical: baseUrl,
  },
};
export default function Home() {
  return (
    <main
      className={`min-h-screen flex flex-col items-center justify-center p-4 text-center ${poppins.className}`}
      style={{
        background: "linear-gradient(135deg, #fff8e1, #ffeb3b)",
      }}
    >
      {/* Heading */}
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 text-amber-900 max-w-sm sm:max-w-md">
        Bestie Ko Kitna Jaanta Hai?
      </h1>

      {/* Subheading */}
      <p className="text-sm sm:text-base text-amber-800 mb-8 max-w-xs sm:max-w-sm leading-relaxed">
        Questions bana, share kar, jawab dekh
      </p>

      {/* Steps */}
      <div className="w-full max-w-sm sm:max-w-md space-y-3 mb-8">
        <div className="bg-yellow-200 rounded-2xl p-4 border border-yellow-300">
          <h3 className="font-semibold text-yellow-900 mb-1">Questions Banao</h3>
          <p className="text-xs sm:text-sm text-yellow-800">Personal sawal likho</p>
        </div>

        <div className="bg-yellow-200 rounded-2xl p-4 border border-yellow-300">
          <h3 className="font-semibold text-yellow-900 mb-1">Link Share Karo</h3>
          <p className="text-xs sm:text-sm text-yellow-800">Bestie ko bhej do</p>
        </div>

        <div className="bg-yellow-200 rounded-2xl p-4 border border-yellow-300">
          <h3 className="font-semibold text-yellow-900 mb-1">Results Dekho</h3>
          <p className="text-xs sm:text-sm text-yellow-800">Kitna jaante hai pata karo</p>
        </div>
      </div>

      {/* CTA Button */}
      <Link href="/create-questions">
        <button className="w-full max-w-xs px-6 py-3 bg-yellow-500 text-yellow-900 font-semibold rounded-full shadow-md hover:bg-yellow-400 transition-colors">
          Start Karte Hai
        </button>
      </Link>
    </main>
  );
}
// app/page.tsx

////////////-------------  seo optimizes version ////////////-------------

// import Link from "next/link";
// import { Poppins } from "next/font/google";
// import type { Metadata } from "next";

// const poppins = Poppins({
//   subsets: ["latin"],
//   weight: ["400", "600", "700"],
// });

// const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

// export const metadata: Metadata = {
//   title:
//     "Know Your Besties - Free Friendship Quiz Maker | Test How Well Your Best Friend Knows You",
//   description:
//     "Create personalized quiz questions for your best friend in Hindi & English. Discover hidden thoughts, strengthen bonds, and have fun conversations. Free friendship test maker with instant results.",
//   keywords: [
//     "bestie quiz maker",
//     "friendship test free",
//     "best friend quiz questions",
//     "how well does your friend know you",
//     "friendship quiz hindi english",
//     "personal questions for friends",
//     "bestie test online",
//     "friend quiz generator",
//   ],
//   openGraph: {
//     title: "Know Your Besties - Free Friendship Quiz Maker",
//     description:
//       "Create personalized quiz questions for your best friend. Discover how well they know you with our free friendship test maker.",
//     url: baseUrl,
//     images: [
//       {
//         url: `${baseUrl}/og-image.png`,
//         width: 1200,
//         height: 630,
//         alt: "Know Your Besties - Create quiz questions for your best friend",
//       },
//     ],
//   },
//   alternates: {
//     canonical: baseUrl,
//   },
// };

// export default function Home() {
//   return (
//     <>
//       {/* Hero Section */}
//       <main
//         className={`min-h-screen flex flex-col items-center justify-center p-4 text-center ${poppins.className}`}
//         style={{
//           background: "linear-gradient(135deg, #fff8e1, #ffeb3b)",
//         }}
//       >
//         {/* Main Heading */}
//         <header className="mb-8">
//           <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 text-amber-900 max-w-2xl leading-tight">
//             Bestie Ko Kitna Jaanta Hai Tu? 💛
//           </h1>

//           <h2 className="text-lg sm:text-xl font-semibold mb-3 text-amber-800 max-w-xl">
//             Free Friendship Quiz Maker
//           </h2>

//           <p className="text-sm sm:text-base text-amber-800 mb-4 max-w-lg leading-relaxed">
//             Create personal quiz questions, share with your bestie, and discover
//             how well they really know you
//           </p>

//           {/* Value Proposition */}
//           <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-4 mb-6 max-w-md mx-auto">
//             <p className="text-xs sm:text-sm text-amber-900 font-medium">
//               ✨ Start conversations you never had
//               <br />
//               💕 Strengthen your friendship bonds
//               <br />
//               🎯 Get honest answers to personal questions
//             </p>
//           </div>
//         </header>

//         {/* How It Works */}
//         <section
//           className="w-full max-w-sm sm:max-w-md space-y-3 mb-8"
//           aria-labelledby="how-it-works"
//         >
//           <h3 id="how-it-works" className="sr-only">
//             How Know Your Besties Works
//           </h3>

//           <article className="bg-yellow-200 rounded-2xl p-4 border border-yellow-300">
//             <h4 className="font-semibold text-yellow-900 mb-1">
//               1. Questions Banao
//             </h4>
//             <p className="text-xs sm:text-sm text-yellow-800">
//               Create personal questions your bestie should know about you
//             </p>
//           </article>

//           <article className="bg-yellow-200 rounded-2xl p-4 border border-yellow-300">
//             <h4 className="font-semibold text-yellow-900 mb-1">
//               2. Link Share Karo
//             </h4>
//             <p className="text-xs sm:text-sm text-yellow-800">
//               Send the quiz link to your best friend instantly
//             </p>
//           </article>

//           <article className="bg-yellow-200 rounded-2xl p-4 border border-yellow-300">
//             <h4 className="font-semibold text-yellow-900 mb-1">
//               3. Results Dekho
//             </h4>
//             <p className="text-xs sm:text-sm text-yellow-800">
//               See their answers and discover how well they know you
//             </p>
//           </article>
//         </section>

//         {/* CTA Button */}
//         <div className="mb-8">
//           <Link
//             href="/create-questions"
//             aria-label="Start creating your bestie quiz now"
//           >
//             <button className="w-full max-w-xs px-6 py-3 bg-yellow-500 text-yellow-900 font-semibold rounded-full shadow-md hover:bg-yellow-400 transition-colors text-sm sm:text-base">
//               Start Karte Hai - FREE!
//             </button>
//           </Link>
//         </div>

//         {/* Social Proof & Features */}
//         <aside className="max-w-md">
//           <div className="grid grid-cols-2 gap-4 text-center mb-4">
//             <div className="bg-white/30 rounded-lg p-3">
//               <div className="text-lg font-bold text-amber-900">100%</div>
//               <div className="text-xs text-amber-800">Free Forever</div>
//             </div>
//             <div className="bg-white/30 rounded-lg p-3">
//               <div className="text-lg font-bold text-amber-900">3 Types</div>
//               <div className="text-xs text-amber-800">Question Formats</div>
//             </div>
//           </div>

//           <p className="text-xs text-amber-700 mb-2">
//             Perfect for: Best friends, couples, family members, close friends
//           </p>

//           <p className="text-xs text-amber-600">
//             Available in Hindi & English • No signup required • Instant results
//           </p>
//         </aside>
//       </main>

//       {/* SEO Content Section */}
//       <section className="bg-gradient-to-b from-yellow-50 to-white py-12 px-4">
//         <div className="max-w-4xl mx-auto">
//           <div className="text-center mb-8">
//             <h2 className="text-2xl font-bold text-gray-900 mb-4">
//               Why Use Our Friendship Quiz Maker?
//             </h2>
//             <p className="text-gray-700 max-w-2xl mx-auto">
//               Know Your Besties helps you create meaningful conversations with
//               your closest friends. Ask questions you've always wondered about
//               but never found the right moment to discuss.
//             </p>
//           </div>

//           <div className="grid md:grid-cols-2 gap-8 mb-12">
//             <article>
//               <h3 className="text-xl font-semibold text-gray-900 mb-3">
//                 Perfect for Deep Conversations
//               </h3>
//               <p className="text-gray-700 mb-4">
//                 Sometimes it's hard to ask personal questions directly. Our quiz
//                 format makes it fun and comfortable to explore deeper topics
//                 with your best friend, from childhood memories to future dreams.
//               </p>
//               <ul className="text-sm text-gray-600 space-y-1">
//                 <li>• Personal questions about preferences and opinions</li>
//                 <li>• Memory-based questions about shared experiences</li>
//                 <li>• Future plans and aspirations</li>
//                 <li>• Fun hypothetical scenarios</li>
//               </ul>
//             </article>

//             <article>
//               <h3 className="text-xl font-semibold text-gray-900 mb-3">
//                 Three Question Types
//               </h3>
//               <p className="text-gray-700 mb-4">
//                 Create the perfect mix of questions with our flexible format
//                 options. Whether you want quick yes/no answers or detailed
//                 responses, we've got you covered.
//               </p>
//               <ul className="text-sm text-gray-600 space-y-1">
//                 <li>
//                   • <strong>Multiple Choice:</strong> Great for preferences and
//                   favorites
//                 </li>
//                 <li>
//                   • <strong>Yes/No:</strong> Perfect for quick personality
//                   insights
//                 </li>
//                 <li>
//                   • <strong>Open Text:</strong> Ideal for detailed thoughts and
//                   memories
//                 </li>
//               </ul>
//             </article>
//           </div>

//           <div className="bg-amber-50 rounded-2xl p-6 text-center">
//             <h3 className="text-xl font-semibold text-amber-900 mb-3">
//               Start Building Stronger Friendships Today
//             </h3>
//             <p className="text-amber-800 mb-4 max-w-2xl mx-auto">
//               Join thousands of friends who have discovered new things about
//               each other through our fun, easy-to-use quiz maker. Create your
//               first bestie quiz in under 5 minutes!
//             </p>
//             <Link href="/create-questions">
//               <button className="px-8 py-3 bg-amber-500 text-white font-semibold rounded-full hover:bg-amber-400 transition-colors">
//                 Create Your First Quiz
//               </button>
//             </Link>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }
