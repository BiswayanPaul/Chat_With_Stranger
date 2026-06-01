export default function FAQPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="mb-8 text-4xl font-bold">Frequently Asked Questions</h1>

      <div className="space-y-8">
        <div>
          <h2 className="text-xl font-semibold">Is Anonymous Chat free?</h2>

          <p>Yes. The platform is completely free to use.</p>
        </div>

        <div>
          <h2 className="text-xl font-semibold">Do I need an account?</h2>

          <p>No registration is required.</p>
        </div>

        <div>
          <h2 className="text-xl font-semibold">Are chats saved?</h2>

          <p>Conversations are intended to be temporary.</p>
        </div>
      </div>
    </div>
  );
}
