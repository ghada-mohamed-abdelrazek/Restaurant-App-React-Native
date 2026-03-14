import React from "react";
import { Image } from "react-native";
import Onboarding from "react-native-onboarding-swiper";

const OnboardingScreen = ({ navigation }) => {
  return (
    <Onboarding
      onSkip={() => navigation.replace("Login")}
      onDone={() => navigation.replace("Login")}
      pages={[
        {
          backgroundColor: "#fff",
          image: (
            <Image
              source={require("../assets/images/onboarding1.png")}
              style={{ width: 250, height: 250 }}
            />
          ),
          title: "All your favorites",
          subtitle:
            "Get all your loved foods in one place, you just place the order we do the rest",
        },
        {
          backgroundColor: "#fff",
          image: (
            <Image
              source={require("../assets/images/onboarding2.png")}
              style={{ width: 250, height: 250 }}
            />
          ),
          title: "Order from chosen chef",
          subtitle:
            "Get all your loved foods in one place, you just place the order we do the rest",
        },
        {
          backgroundColor: "#fff",
          image: (
            <Image
              source={require("../assets/images/onboarding3.png")}
              style={{ width: 250, height: 250 }}
            />
          ),
          title: "Free delivery offers",
          subtitle:
            "Get all your loved foods in one place, you just place the order we do the rest",
        },
      ]}
    />
  );
};

export default OnboardingScreen;