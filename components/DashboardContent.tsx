"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CreateLinkModal } from "@/components/links/CreateLinkModal";
import { EditLinkModal } from "@/components/links/EditLinkModal";
import { DeleteConfirmDialog } from "@/components/links/DeleteConfirmDialog";

interface Link {
  id: number;
  url: string;
  shortCode: string;
  createdAt: Date;
  updatedAt: Date;
  formattedUpdatedAt: string;
}

interface DashboardContentProps {
  initialLinks: Link[];
}

export function DashboardContent({ initialLinks }: DashboardContentProps) {
  const [links, setLinks] = useState<Link[]>(initialLinks);
  const [modalOpen, setModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedLink, setSelectedLink] = useState<Link | null>(null);

  const handleCreateSuccess = async () => {
    // Revalidate and fetch fresh data
    // Since we can't directly revalidate from client, we'll do a simple refresh
    // In a production app, you might want to use SWR or React Query for this
    window.location.reload();
  };

  const handleEditClick = (link: Link) => {
    setSelectedLink(link);
    setEditModalOpen(true);
  };

  const handleDeleteClick = (link: Link) => {
    setSelectedLink(link);
    setDeleteDialogOpen(true);
  };

  const handleEditSuccess = async () => {
    window.location.reload();
  };

  const handleDeleteSuccess = async () => {
    window.location.reload();
  };

  return (
    <>
      <div className="min-h-[calc(100vh-4rem)] bg-background p-6">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
            <p className="text-muted-foreground">
              Manage and track your shortened links
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-8">
            {links.length === 0 ? (
              <div className="text-center space-y-4">
                <p className="text-muted-foreground">No links created yet</p>
                <Button size="lg" onClick={() => setModalOpen(true)}>
                  Create Your First Link
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold">Your Links</h2>
                  <Button onClick={() => setModalOpen(true)}>
                    Create New Link
                  </Button>
                </div>
                <ul className="space-y-2">
                  {links.map((link: any) => (
                    <li
                      key={link.id}
                      className="flex flex-col md:flex-row md:items-center md:justify-between rounded border border-muted bg-muted/40 p-4"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="font-medium truncate">{link.url}</div>
                        <div className="text-sm text-muted-foreground truncate">
                          Short:{" "}
                          <span className="font-mono">{link.shortCode}</span>
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Updated: {link.formattedUpdatedAt}
                        </div>
                      </div>
                      <div className="mt-2 md:mt-0 md:ml-4 flex gap-2">
                        <Button size="sm" variant="outline" asChild>
                          <a
                            href={`/l/${link.shortCode}`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Open
                          </a>
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEditClick(link)}
                        >
                          Edit
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => handleDeleteClick(link)}
                        >
                          Delete
                        </Button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      <CreateLinkModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        onSuccess={handleCreateSuccess}
      />

      {selectedLink && (
        <>
          <EditLinkModal
            open={editModalOpen}
            onOpenChange={setEditModalOpen}
            linkId={selectedLink.id}
            initialUrl={selectedLink.url}
            initialShortCode={selectedLink.shortCode}
            onSuccess={handleEditSuccess}
          />

          <DeleteConfirmDialog
            open={deleteDialogOpen}
            onOpenChange={setDeleteDialogOpen}
            linkId={selectedLink.id}
            shortCode={selectedLink.shortCode}
            onSuccess={handleDeleteSuccess}
          />
        </>
      )}
    </>
  );
}
