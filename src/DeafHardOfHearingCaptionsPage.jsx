import appStoreButton from "./assets/downloadbtn.svg";
import appIcon from "./assets/ekto.png";

const everydaySituations = [
  "Dinner with friends or family, especially when people speak across the table.",
  "Lectures, talks, meetups, and church services where the speaker is not nearby.",
  "Doctor appointments, clinics, and reception desks where details matter.",
  "Airports, hotels, travel counters, and other busy public places.",
  "Conferences, tours, workshops, and community events with changing speakers.",
];

function DeafHardOfHearingCaptionsPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="px-6 py-4 bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-[1000px] mx-auto flex items-center justify-between gap-4">
          <a href="/" className="flex items-center gap-3">
            <img
              src={appIcon}
              alt="ekto: Live AI Captions app icon"
              className="w-10 h-10 rounded-lg shadow-lg"
            />
            <span className="text-lg font-bold text-slate-900">
              ekto: Live AI Captions
            </span>
          </a>
          <a
            href="https://apps.apple.com/app/id6740196773"
            className="bg-blue-700 text-white px-4 sm:px-5 py-2 rounded-lg hover:bg-blue-800 transition-colors text-sm sm:text-base"
          >
            Download
          </a>
        </div>
      </header>

      <main className="px-6 py-16">
        <article className="max-w-[1000px] mx-auto">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-700 mb-2">
            Blog
          </p>
          <p className="text-sm text-slate-500 mb-6">Updated November 15, 2026</p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-6">
            Live Captions on iPhone for Deaf and Hard-of-Hearing People
          </h1>
          <p className="text-lg leading-8 text-slate-700 mb-8">
            ekto turns speech around you into live captions on your iPhone.
            Open the app, allow microphone access, choose the spoken language,
            and start reading while the conversation continues. Captions can
            help at dinner, in lectures, at appointments, while travelling,
            and at in-person events.
          </p>
          <p className="text-lg leading-8 text-slate-700 mb-10">
            Read speech in its original language or choose translated captions
            when someone speaks another language. Type Reply lets you show a
            large-text response when you want the other person to read your answer.
          </p>

          <section className="mb-12 rounded-2xl border border-blue-200 bg-blue-50 p-6">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-5">How to Start Live Captions in ekto</h2>
            <ol className="list-decimal pl-6 space-y-4 text-lg leading-8 text-slate-700">
              <li><strong>Open ekto on your iPhone.</strong> Connect to the internet and allow microphone access so the app can hear the conversation.</li>
              <li><strong>Choose captions or translation.</strong> Use captions for the original spoken words. In translation mode, choose the spoken language and the language you want to read.</li>
              <li><strong>Place the phone where it can hear clearly.</strong> Start the session and read the captions as people speak. Move closer when possible and check details if noise or overlapping speech makes the text unclear.</li>
            </ol>
          </section>

          <figure className="mb-12 overflow-hidden rounded-2xl bg-white border border-slate-200">
            <img
              src="/blog/bigreply.png"
              alt="iPhone showing live captions for a dinner question and Type Reply text for the response medium rare"
              className="w-full max-h-[560px] object-contain"
            />
          </figure>

          <section className="mb-12 rounded-2xl bg-white p-6 border border-slate-200">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-5">
              What Live Captions Do
            </h2>
            <p className="text-lg leading-8 text-slate-700 mb-5">
              Live captions convert spoken words into readable text in real
              time. Instead of guessing what someone said, you can read the
              words as the conversation continues.
            </p>
            <p className="text-lg leading-8 text-slate-700">
              This is useful when speech is fast, the room is noisy, the speaker
              is far away, or you need a second way to follow the conversation.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-5">Same-Language Captions or Translated Captions?</h2>
            <p className="text-lg leading-8 text-slate-700">
              Same-language captions show speech as text in the language being
              spoken: someone speaks English, and you read English. Translated
              captions show the meaning in your chosen reading language. Choose
              the mode that helps you follow the conversation; you do not need
              a translation when you simply want to read the original words.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-5">
              Why Long-Distance Captions Matter
            </h2>
            <p className="text-lg leading-8 text-slate-700 mb-5">
              Many important conversations do not happen face to face at a quiet
              desk. They happen across a dinner table, from the front of a
              lecture hall, behind a hotel counter, or from a doctor standing a
              few steps away.
            </p>
            <p className="text-lg leading-8 text-slate-700">
              ekto can help capture speech from across a table or room when
              conditions allow. That matters because distance is one of the
              everyday reasons people miss details, even when they are paying
              close attention.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-5">
              Everyday Places Where Live Captions Help
            </h2>
            <ul className="list-disc pl-6 space-y-3 text-lg leading-8 text-slate-700">
              {everydaySituations.map((situation) => (
                <li key={situation}>{situation}</li>
              ))}
            </ul>
            <p className="mt-5 text-lg leading-8 text-slate-700">
              Organizing a talk, workshop, or community event? See how to{" "}
              <a href="/for-event-organizers/" className="font-semibold text-blue-700 underline underline-offset-4">share live captions with your audience using Live Link</a>,
              so attendees can read on their own devices through a link or QR code.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-5">
              Stay Independent in Everyday Conversations
            </h2>
            <p className="text-lg leading-8 text-slate-700 mb-5">
              Missing speech can make people feel left out, even in ordinary
              moments. A server asks a question. A friend tells a story. A
              doctor explains the next step. An airport worker gives an update.
              When you miss the words, you may also miss the chance to respond.
            </p>
            <p className="text-lg leading-8 text-slate-700">
              Fast live captions can make those moments easier to handle. They
              give you more context and more time to respond, so you can make
              your own decisions without waiting for someone else to explain
              what was said.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-5">
              Type Reply Helps You Answer Clearly
            </h2>
            <p className="text-lg leading-8 text-slate-700 mb-5">
              Understanding speech is only one side of a conversation. Sometimes
              you also need a simple way to answer. Type Reply lets you type a
              response in large text and flip the screen so the other person
              can read it.
            </p>
            <p className="text-lg leading-8 text-slate-700">
              That can help at restaurants, clinics, hotel desks, airport
              counters, noisy rooms, and other situations where a clear visual
              reply is easier than repeating yourself.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-5">
              A Helpful Tool, Not a Replacement for Required Support
            </h2>
            <p className="text-lg leading-8 text-slate-700">
              ekto can help in many everyday situations, but it does not replace
              professional interpreters, CART captioning, hearing aids, medical
              advice, or legally required accessibility services. For important
              medical, legal, educational, or workplace settings, use the
              support that fits the situation and your rights.
            </p>
          </section>

          <section className="rounded-3xl bg-slate-900 px-8 py-10 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Use ekto to Stay Independent in Real Conversations
            </h2>
            <p className="text-lg leading-8 text-slate-300 mb-8">
              Follow speech and respond in real-world conversations, from
              dinners and appointments to airports, hotels, lectures, and
              events.
            </p>
            <a
              href="https://apps.apple.com/app/id6740196773"
              aria-label="Download ekto: Live AI Captions on the App Store"
            >
              <img
                src={appStoreButton}
                alt="Download ekto: Live AI Captions on the App Store"
                className="h-16 mx-auto hover:scale-105 transition-transform"
              />
            </a>
          </section>
        </article>
      </main>
    </div>
  );
}

export default DeafHardOfHearingCaptionsPage;
