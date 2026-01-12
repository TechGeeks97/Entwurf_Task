"use client";

import { Input } from "@/components/ui/Input";
import {
  FooterContainer,
  FooterContent,
  LogoSection,
  LogoXSVG,
  RightSection,
  NewsletterSection,
  NewsletterText,
  NewsletterForm,
  JoinButton,
  NavLinksSection,
  NavColumn,
  NavLink,
  BottomSection,
  LegalLinks,
  LegalLink,
  BuiltWith,
} from "./Footer.styles";

export function Footer() {
  return (
    <FooterContainer>
      <FooterContent>
        <LogoSection>
          <LogoXSVG viewBox="0 0 100 100" fill="currentColor">
            <polygon points="0,0 30,0 50,25 20,25" />
            <polygon points="70,0 100,0 80,25 50,25" />
            <polygon points="0,100 20,75 50,75 30,100" />
            <polygon points="50,75 80,75 100,100 70,100" />
          </LogoXSVG>
        </LogoSection>

        <RightSection>
          <NewsletterSection>
            <NewsletterText>Sign up to our newsletter</NewsletterText>
            <NewsletterForm onSubmit={(e) => e.preventDefault()}>
              <Input type="email" placeholder="jp@entwurf.co.uk" variant="dark" />
              <JoinButton type="submit">Join →</JoinButton>
            </NewsletterForm>
          </NewsletterSection>

          <NavLinksSection>
            <NavColumn>
              <NavLink href="#">Albums</NavLink>
              <NavLink href="#">Playlists</NavLink>
              <NavLink href="#">Labels</NavLink>
            </NavColumn>

            <NavColumn>
              <NavLink href="#">About</NavLink>
              <NavLink href="#">Works</NavLink>
              <NavLink href="#">Contact</NavLink>
            </NavColumn>

            <NavColumn>
              <NavLink href="#">Facebook</NavLink>
              <NavLink href="#">Instagram</NavLink>
              <NavLink href="#">YouTube</NavLink>
            </NavColumn>
          </NavLinksSection>

          <BottomSection>
            <LegalLinks>
              <LegalLink href="#">Terms & Conditions</LegalLink>
              <LegalLink href="#">Privacy Policy</LegalLink>
              <LegalLink href="#">Licensing</LegalLink>
            </LegalLinks>
            <BuiltWith>
              Built with <a href="#">Flex</a> by Harvest Media
            </BuiltWith>
          </BottomSection>
        </RightSection>
      </FooterContent>
    </FooterContainer>
  );
}
