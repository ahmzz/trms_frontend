// import { useRef, useState } from "react";
// import { useMutation, useQueryClient } from "@tanstack/react-query";
// import { Upload } from "lucide-react";
// import { useToast } from "../hooks/user-toast";
// import { transactionApi } from "../services/transactionApi";
// import { Button } from "./ui/button";

// export const CsvUpload = () => {
//   const fileInputRef = useRef<HTMLInputElement>(null);
//   const [fileName, setFileName] = useState<string | null>(null);
//   const queryClient = useQueryClient();
//   const { toast } = useToast();

//   const mutation = useMutation({
//     mutationFn: transactionApi.importCsv,
//     onSuccess: (result) => {
//       toast({
//         title: "Import Successful",
//         description: `Imported: ${result.imported}, Skipped: ${result.skipped}`,
//       });
//       queryClient.invalidateQueries({ queryKey: ["dashboard"] });
//       queryClient.invalidateQueries({ queryKey: ["transactions"] });
//       setFileName(null);
//       if (fileInputRef.current) fileInputRef.current.value = "";
//     },
//     onError: () => {
//       toast({
//         title: "Import Failed",
//         description: "Something went wrong while importing the CSV.",
//         variant: "destructive",
//       });
//     },
//   });

//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     if (!file) return;
//     setFileName(file.name);
//     mutation.mutate(file);
//   };

//   return (
//     <div className="flex items-center gap-4">
//       <input
//         ref={fileInputRef}
//         type="file"
//         accept=".csv"
//         className="hidden"
//         onChange={handleFileChange}
//       />
//       <Button
//         variant="outline"
//         onClick={() => fileInputRef.current?.click()}
//         disabled={mutation.isPending}
//       >
//         <Upload className="mr-2 h-4 w-4" />
//         {mutation.isPending ? "Uploading…" : "Upload CSV"}
//       </Button>
//       {fileName && !mutation.isPending && (
//         <span className="text-sm text-muted-foreground">{fileName}</span>
//       )}
//     </div>
//   );
// };


import { useRef, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Upload, Loader2 } from "lucide-react";
import { useToast } from "../hooks/user-toast";
import { transactionApi } from "../services/transactionApi";
import { Button } from "./ui/button";

export const CsvUpload = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const mutation = useMutation({
    mutationFn: transactionApi.importCsv,
    onSuccess: (result) => {
      toast({
        title: "Import Successful",
        description: `Imported: ${result.imported}, Skipped: ${result.skipped}`,
      });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
      setFileName(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    },
    onError: () => {
      toast({
        title: "Import Failed",
        description: "Something went wrong while importing the CSV.",
        variant: "destructive",
      });
    },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    mutation.mutate(file);
  };

  return (
    <div className="flex items-center gap-4">
      <input
        ref={fileInputRef}
        type="file"
        accept=".csv"
        className="hidden"
        onChange={handleFileChange}
      />
      <Button
        variant="outline"
        onClick={() => fileInputRef.current?.click()}
        disabled={mutation.isPending}
      >
        {mutation.isPending ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <Upload className="mr-2 h-4 w-4" />
        )}
        {mutation.isPending ? "Uploading…" : "Upload CSV"}
      </Button>

      {mutation.isPending && (
        <span className="text-sm text-muted-foreground animate-pulse">
          Processing {fileName}…
        </span>
      )}

      {fileName && !mutation.isPending && (
        <span className="text-sm text-muted-foreground">{fileName}</span>
      )}
    </div>
  );
};