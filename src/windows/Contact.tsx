import { WindowControls } from "../components";
import { socials } from "../constants";
import WindowWrapper from "../hoc/WindowWrapper";

const Contact = () => {
    return (
        <>
            <div id="window-header">
                <WindowControls target="contact" />
                <h2>Contact Me</h2>
            </div>

            <div className="p-5 space-y-5">
                <img
                    src="/images/kishan.jpg"
                    alt="Kishan"
                    className="w-20 rounded-full"
                />
                <h3>Let's connect!</h3>
                <p>Got a idea ? or want to work together?</p>
                <p>SDE.KISHAN@GMAIL.COM</p>

                <ul>
                    {
                        socials.map(({ id, bg, link, icon, text }) => (
                            <li
                                key={id}
                                className="mb-2"
                                style={{ backgroundColor: bg }}
                            >
                                <a
                                    href={link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    title={text}
                                    className="text-blue-500 hover:text-blue-700"
                                >
                                    <img src={icon} alt={text} className="size-5" />
                                    <p>{text}</p>
                                </a>
                            </li>
                        ))
                    }
                </ul>
            </div>
        </>
    )
}

const ContactWindow = WindowWrapper(Contact, 'contact');

export default ContactWindow;