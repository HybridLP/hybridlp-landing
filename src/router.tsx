import Home from "./pages/home";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import Blogs from "./pages/blogs";
import blogPostDetails from "./pages/blog-post-details";
import proBono from "./pages/pro-bono";
import SignupLogin from "./pages/signup-login";
import AboutUs from "./pages/about-us";
import judgements from "./pages/judgements";
import PrivacyPolicy from "./pages/privacy-policy";
import TermsOfUse from "./pages/terms-of-use";
import Remuneration from "./pages/remuneration";
import RegisterBusiness from "./pages/register-business";
import RequestLegalDrafting from "./pages/request-legal-drafting";
import BookConsultation from "./pages/book-consultation";
import QuickServicePage from "./pages/quick-service";
import LawQuizPage from "./pages/law-quiz";

const routes = createBrowserRouter([
  {
    path: "/",
    Component: Home,
    children: [
      {
        path: "register-business",
        Component: RegisterBusiness,
      },
      {
        path: "request-legal-drafting",
        Component: RequestLegalDrafting,
      },
      {
        path: "legal-drafting",
        Component: RequestLegalDrafting,
      },
      {
        path: "book-consultation",
        Component: BookConsultation,
      },
      {
        path: "consultation",
        Component: BookConsultation,
      },
      {
        path: "law-quiz",
        Component: LawQuizPage,
      },
      {
        path: "remuneration",
        Component: Remuneration,
      },
      {
        path: "terms-of-use",
        Component: TermsOfUse,
      },
      {
        path: "privacy-policy",
        Component: PrivacyPolicy,
      },
      {
        path: "about",
        Component: AboutUs,
      },
      {
        path: "",
        Component: About,
      },
      {
        path: "blogs",
        Component: Blogs,
      },
      {
        path: "probono",
        Component: proBono,
      },
      {
        path: "judgements",
        Component: judgements,
      },
      {
        path: "blogs/:slug",
        Component: blogPostDetails,
      },
    ],
  },
  {
    path: "/auth",
    Component: SignupLogin,
  },
  {
    path: "/quick-service",
    Component: QuickServicePage,
  },
  {
    path: "*",
    Component: NotFound,
  },
]);
export default () => <RouterProvider router={routes} />;
