//import React from "react";
import { Github, Linkedin, Mail, Code, Palette, Smartphone, ExternalLink } from 'lucide-react';

const About = ({ hasAnimated}) => {
    const features = [
        {
            icon: <Code className="w-8 h-8 mb-4 text-black" />,
            title: "Temiz Kod",
            description: "En iyi uygulamaları takip ederek sürdürülebilir, ölçeklenebilir kod yazmaya çalışıyorum."
        },

        {
            icon: <Palette className="w-8 h-8 mb-4 text-black" />,
            title: "UI/UX Dizaynları",
            description: "En iyi uygulamaları takip ederek sürdürülebilir, ölçeklenebilir kod yazmaya çalışıyorum."
        },

        {
            icon: <Linkedin className="w-8 h-8 mb-4 text-black" />,
            title: "LinkedIn",
            description: "En iyi uygulamaları takip ederek sürdürülebilir, ölçeklenebilir kod yazmaya çalışıyorum."
        },

        {
            icon: <Mail className="w-8 h-8 mb-4 text-black" />,
            title: "E-Posta",
            description: "En iyi uygulamaları takip ederek sürdürülebilir, ölçeklenebilir kod yazmaya çalışıyorum."
        },

        {
            icon: <Github className="w-8 h-8 mb-4 text-black" />,
            title: "Github ile Versiyonlama",
            description: "En iyi uygulamaları takip ederek sürdürülebilir, ölçeklenebilir kod yazmaya çalışıyorum."
        },

        {
            icon: <Smartphone className="w-8 h-8 mb-4 text-black" />,
            title: "Responsive Tasarımlar",
            description: "En iyi uygulamaları takip ederek sürdürülebilir, ölçeklenebilir kod yazmaya çalışıyorum."
        },

        {
            icon: <ExternalLink className="w-8 h-8 mb-4 text-black" />,
            title: "Performans",
            description: "En iyi uygulamaları takip ederek sürdürülebilir, ölçeklenebilir kod yazmaya çalışıyorum."
        },
    ];

    return (
        <section id="about" className="py-16 px-6 bg-gray-50">
            <div className="max-w-6xl mx-auto">
                <div className={`transition-all duration-1000 delay-200 ${hasAnimated.about ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <h2 className="text-4xl font-bold mb-12 text-center">Hakkımda</h2>
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <p className="text-lg text-gray-700 mb-6">
                                12-13 yaşlarımdan bu yana bilgisayarlara ve bilgisayar oyunlarına olan merakım giderek değişti ve zamanla bilgisayar programlarına, web ve 3B tasarım gibi mühendislik programlarına yönelerek devam etti.
                                Bu süreçte kendimi geliştirmek adına birçok IEEE konferanslarına, bootcamp ve uzun süreli kurslara giderek sertifikalar ve katılım belgeleri alarak, projelerde çalışarak eğitime ve kendimi geliştirmeye devam ediyorum.

                            </p>

                            <p className="text-lg text-gray-700 mb-6">
                                Web tasarıma olan merakım internet sitelerinin nasıl çalıştığını merak etmemle başladı...
                            </p>
                            <div className="flex space-x-4">
                                <Github className="w-6 h-6 text-gray-600 hover:text-black cursor-pointer transition-colors" />
                                <Linkedin className="w-6 h-6 text-gray-600 hover:text-black cursor-pointer transition-colors" />
                                <Mail className="w-6 h-6 text-gray-600 hover:text-black cursor-pointer transition-colors" />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            {features.map((feature, index) => (
                                <div key={index} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                                    {features.icon}
                                    <h3 className="font-semibold mb-2">{feature.title}</h3>
                                    <p className="text-gray-600 text-sm">{feature.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About;