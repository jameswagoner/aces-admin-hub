import { useState } from "react";
import { Search, Play, FileText, MoreHorizontal, Download, Eye, Trash2, Upload, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { FilterSelect } from "@/components/shared";
import { toast } from "@/hooks/use-toast";

interface ContentItem {
  id: string;
  title: string;
  type: "video" | "pdf";
  duration?: string;
  pages?: number;
  fileSize: string;
  uploadedAt: string;
  thumbnail: string;
}

const initialContent: ContentItem[] = [
  { id: "cnt_001", title: "Fire Safety Training Video", type: "video", duration: "45:00", fileSize: "245 MB", uploadedAt: "2024-01-15", thumbnail: "🔥" },
  { id: "cnt_002", title: "OSHA Guidelines 2024", type: "pdf", pages: 32, fileSize: "4.2 MB", uploadedAt: "2024-01-12", thumbnail: "📋" },
  { id: "cnt_003", title: "PPE Usage Demonstration", type: "video", duration: "28:30", fileSize: "180 MB", uploadedAt: "2024-01-10", thumbnail: "🦺" },
  { id: "cnt_004", title: "Electrical Safety Handbook", type: "pdf", pages: 48, fileSize: "6.8 MB", uploadedAt: "2024-01-08", thumbnail: "⚡" },
  { id: "cnt_005", title: "Ladder Safety Tutorial", type: "video", duration: "35:15", fileSize: "210 MB", uploadedAt: "2024-01-05", thumbnail: "🪜" },
  { id: "cnt_006", title: "Chemical Handling Procedures", type: "pdf", pages: 24, fileSize: "3.1 MB", uploadedAt: "2024-01-03", thumbnail: "🧪" },
  { id: "cnt_007", title: "Confined Space Entry Guide", type: "video", duration: "42:00", fileSize: "260 MB", uploadedAt: "2023-12-28", thumbnail: "🚧" },
  { id: "cnt_008", title: "Emergency Response Manual", type: "pdf", pages: 56, fileSize: "8.4 MB", uploadedAt: "2023-12-25", thumbnail: "🚨" },
  { id: "cnt_009", title: "Forklift Operation Basics", type: "video", duration: "55:00", fileSize: "320 MB", uploadedAt: "2023-12-20", thumbnail: "🚜" },
  { id: "cnt_010", title: "Hearing Protection Guide", type: "pdf", pages: 18, fileSize: "2.5 MB", uploadedAt: "2023-12-18", thumbnail: "👂" },
  { id: "cnt_011", title: "Lockout Tagout Procedures", type: "video", duration: "38:45", fileSize: "225 MB", uploadedAt: "2023-12-15", thumbnail: "🔒" },
  { id: "cnt_012", title: "Respiratory Protection Standards", type: "pdf", pages: 40, fileSize: "5.6 MB", uploadedAt: "2023-12-12", thumbnail: "😷" },
];

const ContentLibraryPage = () => {
  const [content] = useState<ContentItem[]>(initialContent);
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 8;

  const filteredContent = content.filter((item) => {
    if (searchQuery && !item.title.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    if (typeFilter === "video" && item.type !== "video") return false;
    if (typeFilter === "pdf" && item.type !== "pdf") return false;
    return true;
  });

  const totalPages = Math.ceil(filteredContent.length / itemsPerPage);
  const paginatedContent = filteredContent.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleTypeFilterChange = (value: string) => {
    setTypeFilter(value);
    setCurrentPage(1);
  };

  const handlePreview = (item: ContentItem) => {
    toast({
      title: "Opening preview",
      description: `Loading ${item.title}...`,
    });
  };

  const handleDownload = (item: ContentItem) => {
    toast({
      title: "Download started",
      description: `Downloading ${item.title}...`,
    });
  };

  const handleDelete = (item: ContentItem) => {
    toast({
      title: "Content deleted",
      description: `${item.title} has been removed.`,
      variant: "destructive",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Content Library</h1>
          <p className="text-muted-foreground">Manage videos and documents for training modules</p>
        </div>
        <Button>
          <Upload className="h-4 w-4 mr-2" />
          Upload Content
        </Button>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input 
            placeholder="Search content..." 
            value={searchQuery} 
            onChange={(e) => handleSearchChange(e.target.value)} 
            className="pl-10" 
          />
        </div>
        <FilterSelect 
          value={typeFilter} 
          onChange={handleTypeFilterChange} 
          options={[
            { value: "video", label: "Videos" }, 
            { value: "pdf", label: "PDFs" }
          ]} 
          placeholder="Type" 
          className="w-36" 
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {paginatedContent.map((item) => (
          <Card key={item.id} className="overflow-hidden group">
            <div className="h-28 bg-muted flex items-center justify-center text-4xl relative">
              {item.thumbnail}
              <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <Button size="sm" variant="secondary" onClick={() => handlePreview(item)}>
                  <Eye className="h-4 w-4" />
                </Button>
                <Button size="sm" variant="secondary" onClick={() => handleDownload(item)}>
                  <Download className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <CardContent className="p-3">
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-sm truncate" title={item.title}>{item.title}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="outline" className="gap-1 text-xs">
                      {item.type === "video" ? (
                        <><Play className="h-3 w-3" /> Video</>
                      ) : (
                        <><FileText className="h-3 w-3" /> PDF</>
                      )}
                    </Badge>
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-7 w-7">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => handlePreview(item)}>
                      <Eye className="h-4 w-4 mr-2" />Preview
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleDownload(item)}>
                      <Download className="h-4 w-4 mr-2" />Download
                    </DropdownMenuItem>
                    <DropdownMenuItem 
                      className="text-destructive" 
                      onClick={() => handleDelete(item)}
                    >
                      <Trash2 className="h-4 w-4 mr-2" />Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              <div className="mt-2 text-xs text-muted-foreground space-y-0.5">
                {item.type === "video" && <p>Duration: {item.duration}</p>}
                {item.type === "pdf" && <p>{item.pages} pages</p>}
                <p>Size: {item.fileSize}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredContent.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No content found matching your criteria.</p>
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-between border-t pt-4">
          <p className="text-sm text-muted-foreground">
            Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, filteredContent.length)} of {filteredContent.length} items
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="h-4 w-4 mr-1" />
              Previous
            </Button>
            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <Button
                  key={page}
                  variant={currentPage === page ? "default" : "outline"}
                  size="sm"
                  className="w-8 h-8 p-0"
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </Button>
              ))}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
            >
              Next
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContentLibraryPage;
