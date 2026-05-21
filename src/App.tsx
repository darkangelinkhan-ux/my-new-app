import { Route, Switch } from "wouter";
import Landing from "./pages/landing";
import Login from "./pages/login";
import Register from "./pages/register";
import Profile from "./pages/profile";
import ClientDashboard from "./pages/client-dashboard";
import MechanicDashboard from "./pages/mechanic-dashboard";
import RequestService from "./pages/request-service";
import Tracking from "./pages/tracking";
import Chat from "./pages/chat";
import Payment from "./pages/payment";
import Rate from "./pages/rate";
import Reviews from "./pages/reviews";
import Clients from "./pages/clients";
import Earnings from "./pages/earnings";
import MechanicRequest from "./pages/mechanic-request";
import NotFound from "./pages/not-found";

export default function App() {
  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/login" component={Login} />
      <Route path="/register" component={Register} />
      <Route path="/profile" component={Profile} />
      <Route path="/client-dashboard" component={ClientDashboard} />
      <Route path="/mechanic-dashboard" component={MechanicDashboard} />
      <Route path="/request-service" component={RequestService} />
      <Route path="/tracking/:id" component={Tracking} />
      <Route path="/chat/:id" component={Chat} />
      <Route path="/payment/:id" component={Payment} />
      <Route path="/rate/:id" component={Rate} />
      <Route path="/reviews" component={Reviews} />
      <Route path="/clients" component={Clients} />
      <Route path="/earnings" component={Earnings} />
      <Route path="/mechanic-request/:id" component={MechanicRequest} />
      <Route component={NotFound} />
    </Switch>
  );
}
