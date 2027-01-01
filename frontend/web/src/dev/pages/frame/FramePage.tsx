import { AppFrame, AppHeader, Button, Grid, LinkProvider, LinkTile, Menu, PageHeader, SideNav, Stack, Text } from "@paco/ui";
import { useEffect, useState } from "react";
import * as styles from "./FramePage.css";

const PARAGRAPHS = Array.from({ length: 40 }, (_, index) => `Paragraph ${index + 1}: the page scrolls under the header.`);

// The frame alone, for the owner to try at every width. A development page, so its text is not translated.
export const FramePage = () => {
  const [hash, setHash] = useState(window.location.hash || "#drive");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [moved, setMoved] = useState("nowhere");
  const [isOver, setIsOver] = useState(false);

  useEffect(() => {
    // The app closes the menu whenever it shows something new, however it got there.
    const follow = () => {
      setHash(window.location.hash);
      setIsMenuOpen(false);
    };
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
  }, []);

  return (
  <LinkProvider navigate={setMoved}>
  <AppFrame isMenuOpen={isMenuOpen} onMenuOpenChange={setIsMenuOpen} data-testid="frame">
    <AppFrame.Header>
      <AppHeader
        brand={<Text as="span">Paco Drive</Text>}
        search={<div className={styles.search}>Search your drive</div>}
        actions={<Button kind="ghost" icon="user" label="Account" />}
        progress={<div className={styles.line} />}
      />
    </AppFrame.Header>

    <AppFrame.Side openLabel="Menu" closeLabel="Close menu" data-testid="side">
      <SideNav footer={<Text tone="secondary">312.4 GB of 1 TB used</Text>}>
        <SideNav.Item href="#drive" icon="home" isCurrent={hash === "#drive"}>My drive</SideNav.Item>
        <SideNav.Item href="#transfers" detail="42%" hasAlert isCurrent={hash === "#transfers"}>Transfers</SideNav.Item>
        <SideNav.Item href="#links" isCurrent={hash === "#links"}>Links</SideNav.Item>
        <SideNav.Item href="#trash" isCurrent={hash === "#trash"}>Trash</SideNav.Item>
      </SideNav>
    </AppFrame.Side>

    <AppFrame.Content data-testid="content">
      <Stack gap={9}>
        <PageHeader data-testid="page-header">
          <PageHeader.Crumbs parents={[{ label: "Giulia", href: "#drive" }, { label: "Family photos", href: "#drive" }]} current="Holidays 2026 and a name long enough to be cut on phones" />
          <PageHeader.Title>Holidays 2026 and a name long enough to be cut on phones</PageHeader.Title>
          <PageHeader.Meta>2 folders · 11 files</PageHeader.Meta>
          <PageHeader.Actions
            compact={
              <Menu trigger={<Button icon="plus" label="New" />}>
                <Menu.Item icon="new-folder" onAction={() => undefined}>New folder</Menu.Item>
                <Menu.Item icon="upload" onAction={() => undefined}>Upload</Menu.Item>
              </Menu>
            }
          >
            <Button kind="tertiary" size="md" icon="new-folder">New folder</Button>
            <Button size="md" icon="upload">Upload</Button>
          </PageHeader.Actions>
        </PageHeader>

        <Grid columns={{ sm: 1, md: 3, lg: 4 }} gap="hairline" as="ul" data-testid="tiles">
          <Grid.Item><LinkTile href="/dolomites" icon="folder" label="Dolomites" description="48 files" isHighlighted={isOver} onDragEnter={() => setIsOver(true)} onDragLeave={() => setIsOver(false)} data-testid="tile" /></Grid.Item>
          <Grid.Item><LinkTile href="#s" icon="folder" label="Sardinia" description="1 folder · 212 files" progress={42} /></Grid.Item>
          <Grid.Item><LinkTile href="#x" icon="folder" label="Drop target" description="Drop into Drop target" isHighlighted /></Grid.Item>
          <Grid.Item><LinkTile href="#l" icon="folder" label="A folder with a name far too long to fit its tile" description="3 folders" /></Grid.Item>
        </Grid>

        <Grid columns={{ sm: 1, md: 3, lg: 4 }} gap="hairline" as="ul" data-testid="large-tiles">
          <Grid.Item><LinkTile href="#d" icon="folder" label="Dolomites" description="48 files" size="large" /></Grid.Item>
          <Grid.Item><LinkTile href="#s" icon="folder" label="Sardinia" description="1 folder · 212 files" size="large" progress={70} /></Grid.Item>
        </Grid>

        <Text data-testid="moved">{`Moved to ${moved}`}</Text>
        <a href="#links">A link in the content to Links</a>
        {PARAGRAPHS.map((text) => <Text key={text}>{text}</Text>)}
      </Stack>
    </AppFrame.Content>
  </AppFrame>
  </LinkProvider>
  );
};
