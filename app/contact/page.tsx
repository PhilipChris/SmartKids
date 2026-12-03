export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#cad3ff] px-6 py-12 md:px-20 md:py-16">
      <section className="mx-auto max-w-2xl rounded-2xl bg-white p-6 shadow-lg sm:p-10">
        <h1 className="text-center text-3xl font-bold text-primary sm:text-4xl">
          Contact Us
        </h1>
        <p className="mt-4 text-center text-gray-600">
          Have a question, suggestion, or feedback about Smart Kids Story Builder?
          We&apos;d love to hear from you.
        </p>

        <form className="mt-8 space-y-5">
          <label className="block font-medium text-gray-700">
            Your name
            <input
              type="text"
              disabled
              className="mt-2 w-full rounded-lg border border-gray-300 bg-gray-100 px-4 py-3"
            />
          </label>
          <label className="block font-medium text-gray-700">
            Email address
            <input
              type="email"
              disabled
              className="mt-2 w-full rounded-lg border border-gray-300 bg-gray-100 px-4 py-3"
            />
          </label>
          <label className="block font-medium text-gray-700">
            Messages
            <textarea
              rows={5}
              disabled
              className="mt-2 w-full resize-y rounded-lg border border-gray-300 bg-gray-100 px-4 py-3"
            />
          </label>
          <button
            type="button"
            disabled
            className="w-full cursor-not-allowed rounded-lg bg-primary px-6 py-3 font-semibold text-white opacity-60"
          >
            Send message
          </button>
          <p className="text-center text-sm text-gray-500">
            chrisphilonline@gmail.com
          </p>
        </form>
      </section>
    </main>
  );
}
