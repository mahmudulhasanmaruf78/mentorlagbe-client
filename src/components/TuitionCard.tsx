import Link from "next/link";
import { BookOpen, MapPin, Monitor, User } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export interface TuitionItem {
  _id: string;
  title: string;
  subject: string;
  classLevel: string;
  mode: "Online" | "Offline";
  location: string;
  monthlyFee: number;
  daysPerWeek: number;
  bannerImage?: string;
  description?: string;
  tutorName: string;
  tutorEmail: string;
  approvalStatus?: "pending" | "approved" | "rejected";
  isActive?: boolean;
}

export function TuitionCard({ tuition }: { tuition: TuitionItem }) {
  return (
    <Card className="flex h-full flex-col overflow-hidden transition-shadow hover:shadow-md">
      <div className="relative h-44 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
        <img
          src={
            tuition.bannerImage ||
            "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80"
          }
          alt={tuition.title}
          className="h-full w-full object-cover"
        />
        <Badge
          variant={tuition.mode === "Online" ? "default" : "success"}
          className="absolute right-3 top-3"
        >
          {tuition.mode}
        </Badge>
      </div>

      <CardHeader className="pb-3">
        <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span className="flex items-center gap-1 font-medium text-indigo-600 dark:text-indigo-400">
            <BookOpen className="h-3.5 w-3.5" />
            {tuition.subject}
          </span>
          <Badge variant="outline">{tuition.classLevel}</Badge>
        </div>
        <CardTitle className="line-clamp-2 text-base">{tuition.title}</CardTitle>
      </CardHeader>

      <CardContent className="flex-1 space-y-2 text-sm text-slate-600 dark:text-slate-400">
        <div className="flex items-center gap-2">
          <User className="h-4 w-4 text-slate-400" />
          <span>{tuition.tutorName}</span>
        </div>
        <div className="flex items-center gap-2">
          {tuition.mode === "Online" ? (
            <Monitor className="h-4 w-4 text-slate-400" />
          ) : (
            <MapPin className="h-4 w-4 text-slate-400" />
          )}
          <span className="truncate">{tuition.location}</span>
        </div>
      </CardContent>

      <CardFooter className="flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
        <div>
          <span className="text-lg font-bold text-slate-900 dark:text-white">
            ৳{tuition.monthlyFee}
          </span>
          <span className="text-xs text-slate-500">/mo</span>
        </div>
        <Link href={`/tuitions/${tuition._id}`}>
          <Button size="sm">View Details</Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
