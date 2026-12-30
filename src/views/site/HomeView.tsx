import { Button, Container, Flex, Heading } from "@radix-ui/themes";
import { LuFilm, LuTvMinimal, LuUsersRound } from "react-icons/lu";

export const HomeView = () => {
  return (
    <Container size="4">
      <Flex align="center" direction="column" gap="6" height="100vh" justify="center">
        <Flex align="center" direction="row" gap="6">
          <Flex
            align="center"
            justify="center"
            style={{
              backgroundColor: "var(--accent-3)",
              borderRadius: "50%",
              color: "var(--accent-10)",
              height: "128px",
              width: "128px",
            }}
          >
            <LuFilm size={75} />
          </Flex>
          <Flex
            align="center"
            justify="center"
            style={{
              backgroundColor: "var(--accent-3)",
              borderRadius: "50%",
              color: "var(--accent-10)",
              height: "128px",
              width: "128px",
            }}
          >
            <LuTvMinimal size={75} />
          </Flex>
          <Flex
            align="center"
            justify="center"
            style={{
              backgroundColor: "var(--accent-3)",
              borderRadius: "50%",
              color: "var(--accent-10)",
              height: "128px",
              width: "128px",
            }}
          >
            <LuUsersRound size={75} />
          </Flex>
        </Flex>
        <Heading align="center" size="9">
          TMDB Explorer
        </Heading>
        <Button color="indigo" size="3" variant="solid">
          Enter
        </Button>
      </Flex>
    </Container>
  );
};
