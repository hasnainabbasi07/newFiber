export const contact = {
  uanLabel: "Phone Number UAN",
  uan: "03 1111-014-495",
  newConnectionLabel: "For New Connection Direct Number",
  newConnection: "0332-333-0614",
  email: "supportisl@nowfiber.com.pk",
};

export const navLinks = [
  { label: "Home", to: "/", type: "route" },
  {
    label: "About Us",
    to: "/about-us",
    type: "route",
    children: [{ label: "Why Us", to: "/why-us", type: "route" }],
  },
  {
    label: "Plans",
    to: "/#plans",
    type: "hash",
    children: [
      {
        label: "Broadband Plans",
        to: "/#plans",
        type: "hash",
        children: [
          {
            label: "Unlimited Internet Plans",
            to: "/unlimited-plans",
            type: "route",
          },
          { label: "Fiber Broadband", to: "/broadband-plans", type: "route" },
          {
            label: "Unlimited Home Wifi Plans",
            to: "/home-wifi-plans",
            type: "route",
          },
        ],
      },
      {
        label: "Corporate Plans",
        to: "/#plans",
        type: "hash",
        children: [
          {
            label: "Internet Leased-Lite Lines",
            to: "/leased-line-plans",
            type: "route",
          },
          {
            label: "Enterprise Solution",
            to: "/enterprise-solutions",
            type: "route",
          },
          { label: "Web Hosting", to: "/web-hosting", type: "route" },
        ],
      },
    ],
  },
  { label: "My Account", to: "/my-account", type: "route" },
  { label: "Contact Us", to: "/contact-us", type: "route" }, // <-- Yahan change kar diya (/#contact se /contact-us)
  { label: "Partner With Us", to: "/partner-with-us", type: "route" },
  {
    label: "Locations",
    to: "#",
    type: "hash",
    children: [
      { label: "Islamabad", to: "/locations/islamabad", type: "route" },
      { label: "Rawalpindi", to: "/locations/rawalpindi", type: "route" },
      { label: "Lahore", to: "/locations/lahore", type: "route" },
    ],
  },
];

export const socialLinks = [
  { label: "Facebook", href: "#" },
  { label: "Twitter", href: "#" },
  { label: "YouTube", href: "#" },
];

export const footerData = {
  about:
    "Now Fiber is a leading internet service provider in Islamabad, offering high-speed fiber broadband with unmatched reliability and performance. Experience seamless connectivity for streaming, gaming, and browsing — all powered by cutting-edge fiber technology.",
  quickLinks: [
    { label: "Home", to: "/", type: "route" },
    { label: "About Us", to: "/about-us", type: "route" },
    { label: "Plans", to: "/#plans", type: "hash" },
    { label: "Unlimited Plans", to: "/unlimited-plans", type: "route" },
    { label: "Contact Us", to: "/contact-us", type: "route" }, // <-- Yahan footer mein bhi route set kar diya
  ],
  copyright: "© 2025 Now Fiber. All Rights Reserved.",
  legalLinks: [
    { label: "Terms & conditions", href: "#" },
    { label: "Privacy Policy", href: "#" },
  ],
};
