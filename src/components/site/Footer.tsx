import { Flex,Link, Text } from "@radix-ui/themes";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export const Footer = () => {
  return (
    <Flex align="center" justify="between" p="4" style={{ borderTop: "1px solid var(--gray-6)" }} width="100%">
      <Text color="gray" size="2">
        Built with React, Vite, Radix UI and React Router
      </Text>
      <Flex align="center" gapX="2">
        <Link href="https://github.com/771ya" target="_blank">
          <Flex align="center" gapX="2">
            <FaGithub color="indigo" size="25" />
            GitHub
          </Flex>
        </Link>
        <Link href="https://ca.linkedin.com/" target="_blank">
          <Flex align="center" gapX="2">
            <FaLinkedin color="indigo" size="25" />
            LinkedIn
          </Flex>
        </Link>
      </Flex>
    </Flex>
  );
};
