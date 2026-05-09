import { motion } from "motion/react";
import { Smartphone, ArrowRight, CheckCircle2, Info, HelpCircle, ChevronRight } from "lucide-react";

export default function Guide() {
  const iosToAndroid = [
    { title: "Back up your iPhone", desc: "Use Google Drive to back up your contacts, calendar, and photos." },
    { title: "Turn off iMessage", desc: "Go to Settings > Messages and turn off iMessage to ensure you receive texts on your new phone." },
    { title: "Sign in on Android", desc: "Use the same Google account to restore your data during the setup process." },
    { title: "Move your apps", desc: "Most popular apps are available on both platforms. Download them from the Play Store." },
  ];

  const androidToIos = [
    { title: "Download 'Move to iOS'", desc: "Get the app from the Google Play Store on your Android device." },
    { title: "Connect to Wi-Fi", desc: "Ensure both devices are plugged into power and connected to the same network." },
    { title: "Transfer Data", desc: "Follow the on-screen prompts to move your contacts, message history, and more." },
    { title: "Set up Apple ID", desc: "Complete the setup on your new iPhone to start using your transferred data." },
  ];

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 pt-12 pb-24 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex p-4 bg-blue-600/10 rounded-3xl mb-8"
          >
            <Smartphone className="w-10 h-10 text-blue-600" />
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-black text-zinc-900 dark:text-white tracking-tighter mb-6">
            SWITCHING <span className="text-blue-600">MADE EASY</span>
          </h1>
          <p className="text-xl text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            Moving your digital life shouldn't be a headache. Follow our step-by-step guides to transfer your data seamlessly.
          </p>
        </div>

        {/* Guides Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24">
          {/* iOS to Android */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-10 bg-zinc-50 dark:bg-zinc-900 rounded-[40px] border border-zinc-200 dark:border-zinc-800"
          >
            <div className="flex items-center gap-4 mb-10">
              <div className="w-12 h-12 bg-white dark:bg-zinc-800 rounded-2xl flex items-center justify-center shadow-sm">
                <Smartphone className="w-6 h-6 text-zinc-900 dark:text-white" />
              </div>
              <h2 className="text-2xl font-black text-zinc-900 dark:text-white tracking-tight">
                iOS to Android
              </h2>
            </div>
            <div className="space-y-8">
              {iosToAndroid.map((step, i) => (
                <div key={i} className="flex gap-6 group">
                  <div className="flex-shrink-0 w-10 h-10 bg-white dark:bg-zinc-800 rounded-full flex items-center justify-center text-sm font-black text-zinc-900 dark:text-white border border-zinc-200 dark:border-zinc-700 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all">
                    {i + 1}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">{step.title}</h3>
                    <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="mt-12 w-full py-4 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-2xl font-bold flex items-center justify-center gap-3 hover:opacity-90 transition-opacity">
              Detailed Android Guide
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>

          {/* Android to iOS */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-10 bg-zinc-50 dark:bg-zinc-900 rounded-[40px] border border-zinc-200 dark:border-zinc-800"
          >
            <div className="flex items-center gap-4 mb-10">
              <div className="w-12 h-12 bg-white dark:bg-zinc-800 rounded-2xl flex items-center justify-center shadow-sm">
                <Smartphone className="w-6 h-6 text-zinc-900 dark:text-white" />
              </div>
              <h2 className="text-2xl font-black text-zinc-900 dark:text-white tracking-tight">
                Android to iOS
              </h2>
            </div>
            <div className="space-y-8">
              {androidToIos.map((step, i) => (
                <div key={i} className="flex gap-6 group">
                  <div className="flex-shrink-0 w-10 h-10 bg-white dark:bg-zinc-800 rounded-full flex items-center justify-center text-sm font-black text-zinc-900 dark:text-white border border-zinc-200 dark:border-zinc-700 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all">
                    {i + 1}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">{step.title}</h3>
                    <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="mt-12 w-full py-4 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-2xl font-bold flex items-center justify-center gap-3 hover:opacity-90 transition-opacity">
              Detailed iOS Guide
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        </div>

        {/* FAQ Section */}
        <section className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-black text-zinc-900 dark:text-white tracking-tighter mb-12 text-center">
            FREQUENTLY ASKED <span className="text-blue-600">QUESTIONS</span>
          </h2>
          <div className="space-y-4">
            {[
              { q: "Will I lose my WhatsApp chats?", a: "No, both platforms now support official chat transfer tools. Use the 'Move to iOS' app for Android to iOS, and the WhatsApp transfer feature for iOS to Android." },
              { q: "Do I need to buy my apps again?", a: "Paid apps are usually platform-specific. However, many subscription-based services (like Netflix or Spotify) work across both platforms with a single login." },
              { q: "How long does the transfer take?", a: "Depending on the amount of data (photos, videos), it can take anywhere from 10 minutes to over an hour. Keep both devices connected to power." },
            ].map((faq, i) => (
              <div key={i} className="p-6 bg-zinc-50 dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800">
                <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-3 flex items-center gap-3">
                  <HelpCircle className="w-5 h-5 text-blue-600" />
                  {faq.q}
                </h3>
                <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed pl-8">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
