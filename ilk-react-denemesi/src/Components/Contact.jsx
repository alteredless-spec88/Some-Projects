//import React from "react";
import { Mail, Github, Linkedin } from 'lucide-react'

import { contactLinks } from '../Data/contact';

const Contact = ({ hasAnimated }) => {
    const contactLinksWithIcons = contactLinks.map (link => ({
        ...link,
        icon: link.label === "E-Posta" ? <Mail className="w-5 h-5 mr-2" /> : link.label === "Github" ? <Github className="w-5 h-5 mr-2" /> : <Linkedin className="w-5 h-5" />
    }));

    return (
        <section id="contact" className="py-16 px-6">
            <div className="max-w-4xl mx-auto text-center">
                <div className={`transition-all duration-100 delay-500 ${hasAnimated.contact ? 'opacity-100 translate-y-0': 'opacity-0 translate-y-10'}`}>
                    <h2 className="text-4xl font-bold mb-8">
                        Haydi Birlikte Çalışalım!
                    </h2>
                    <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
                        Yeni fırsatlara ve heyecan verici projelere her zaman ilgi duymuşumdur.
                        İş birliği yapmak ya da sadece merhaba demek isterseniz çekinmeden iletişime geçebilirsiniz!
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-8">
                        <a href={contactLinksWithIcons[0].href} className={`flex items-center justify-center w-full sm:w-auto ${contactLinksWithIcons[0].className}`}>
                            {contactLinksWithIcons[0].href}
                        </a>
                        <div className="flex gap-4 sm:gap-8">
                            <a href={contactLinksWithIcons[1].href} className={`flex items-center justify-center flex-1 sm:flex-none ${contactLinksWithIcons[1].className}`}>
                                {contactLinksWithIcons[1].icon} {contactLinksWithIcons[1].label}
                            </a>
                            <a href={contactLinksWithIcons[2].href} className={`flex items-center justify-center flex-1 sm:flex-none ${contactLinksWithIcons[2].className}`}>
                                {contactLinksWithIcons[2].icon} {contactLinksWithIcons[2].label}
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;