import Link from "next/link";
import { EmptyState, Button } from "@mantine/core";

import classes from "./game.module.css";

export default function notFound() {
  return (
    <div className={classes.notFoundContainer}>
      <EmptyState
        title="Game Not Found"
        description="The game you are looking for does not exist or has been removed."
        icon={<span className={classes.notFoundIcon}>🎮</span>}
        size="lg"
      >
        <EmptyState.Actions>
          <Button component={Link} href="/" variant="outline" color="blue">
            Go Back Home
          </Button>
        </EmptyState.Actions>
      </EmptyState>
    </div>
  );
}
