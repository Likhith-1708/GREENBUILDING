import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Search, Filter, Award, MapPin, Calendar, TrendingUp, ExternalLink } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const possibleTiers = ["platinum", "gold", "silver"];
const getTierConfig = (tier: string) => {
  switch (tier) {
    case "platinum":
      return { label: "Platinum", color: "text-blue-600", bg: "bg-blue-600/20", hover: "group-hover:text-blue-700" };
    case "gold":
      return { label: "Gold", color: "text-yellow-500", bg: "bg-yellow-500/20", hover: "group-hover:text-yellow-600" };
    case "silver":
      return { label: "Silver", color: "text-gray-500", bg: "bg-gray-500/20", hover: "group-hover:text-gray-600" };
    default:
      return { label: tier, color: "text-muted-foreground", bg: "bg-muted/20", hover: "" };
  }
};

const getStableTierMap = (members: any[]) => {
  // Based on unique Record ID or fallback to idx
  const map: Record<string, string> = {};
  let nextTierIdx = 0;
  members.forEach((member, idx) => {
    let tier = (member.Tier || "").toLowerCase();
    if (possibleTiers.includes(tier)) {
      map[member["Record ID"] || idx] = tier;
    } else {
      // Deterministic fallback: assign based on order
      map[member["Record ID"] || idx] = possibleTiers[nextTierIdx % possibleTiers.length];
      nextTierIdx++;
    }
  });
  return map;
};

const PledgeWall = () => {
  const [members, setMembers] = useState<any[]>([]);
  const [tierMap, setTierMap] = useState<Record<string, string>>({});
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTier, setSelectedTier] = useState<string>("all");
  const [isVisible, setIsVisible] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => { setIsVisible(true); }, []);

  useEffect(() => {
    fetch("https://script.google.com/macros/s/AKfycbzZQsxN7uCuQtUJBlX1LKwnN0zZxq5xltvE1CmI7ITNOhUHdC3GYJM-YNQzL0COezta/exec")
      .then((res) => res.json())
      .then((data) => {
        setMembers(data);
        setTierMap(getStableTierMap(data));
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filteredMembers = members.filter((member) => {
    const tier = tierMap[member["Record ID"] || ""];
    const searchLC = searchTerm.toLowerCase();
    // Include Operating Name in search as well.
    const legalName = (member["Legal Name"] || "").toLowerCase();
    const operatingName = (member["Operating Name"] || "").toLowerCase();
    const industry = (member["Industry"] || "").toLowerCase();
    const address = (member["Address"] || "").toLowerCase();
    const matchesSearch =
      legalName.includes(searchLC) ||
      operatingName.includes(searchLC) ||
      industry.includes(searchLC) ||
      address.includes(searchLC);

    const matchesTier = selectedTier === "all" || tier === selectedTier;
    return matchesSearch && matchesTier;
  });

  // KPI counts should use tierMap over ALL members
  const tierCounts = members.reduce(
    (acc, member) => {
      const tier = tierMap[member["Record ID"] || ""];
      if (possibleTiers.includes(tier)) acc[tier as "platinum" | "gold" | "silver"]++;
      return acc;
    },
    { platinum: 0, gold: 0, silver: 0 }
  );

  if (loading) return <div className="text-center mt-20 font-inter text-xl">Loading...</div>;

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      <Navigation />
      <div className="pt-20 pb-12">
        <div className="container mx-auto px-4">
          {/* Hero Header */}
          <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <h1 className="text-5xl md:text-6xl font-extrabold text-foreground mb-6 font-agenor relative">
              Pledge Wall
              <div className="absolute -top-2 -right-2 w-4 h-4 bg-primary rounded-full animate-pulse"></div>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto font-inter leading-relaxed">
              Discover organizations leading the way in environmental sustainability and positive impact.
            </p>
          </div>

          {/* KPIs */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 mb-16">
            <Card className="group relative text-center shadow-eco hover:shadow-eco-glow transition-all duration-500 hover:-translate-y-4">
              <CardContent className="pt-10 pb-8">
                <div className="w-20 h-20 bg-blue-600/20 rounded-3xl flex items-center justify-center mx-auto shadow-eco-lg group-hover:rotate-12 transition-all duration-500">
                  <Award className="w-10 h-10 text-blue-600" />
                </div>
                <div className="text-5xl font-extrabold font-inter mt-6">{tierCounts.platinum}</div>
                <div className="font-inter text-muted-foreground mt-2">Platinum Certified</div>
              </CardContent>
            </Card>
            <Card className="group relative text-center shadow-eco hover:shadow-eco-glow transition-all duration-500 hover:-translate-y-4">
              <CardContent className="pt-10 pb-8">
                <div className="w-20 h-20 bg-yellow-500/20 rounded-3xl flex items-center justify-center mx-auto shadow-eco-lg group-hover:rotate-12 transition-all duration-500">
                  <Award className="w-10 h-10 text-yellow-500" />
                </div>
                <div className="text-5xl font-extrabold font-inter mt-6">{tierCounts.gold}</div>
                <div className="font-inter text-muted-foreground mt-2">Gold Certified</div>
              </CardContent>
            </Card>
            <Card className="group relative text-center shadow-eco hover:shadow-eco-glow transition-all duration-500 hover:-translate-y-4">
              <CardContent className="pt-10 pb-8">
                <div className="w-20 h-20 bg-gray-500/20 rounded-3xl flex items-center justify-center mx-auto shadow-eco-lg group-hover:rotate-12 transition-all duration-500">
                  <Award className="w-10 h-10 text-gray-500" />
                </div>
                <div className="text-5xl font-extrabold font-inter mt-6">{tierCounts.silver}</div>
                <div className="font-inter text-muted-foreground mt-2">Silver Certified</div>
              </CardContent>
            </Card>
            <Card className="group relative text-center shadow-eco hover:shadow-eco-glow transition-all duration-500 hover:-translate-y-4">
              <CardContent className="pt-10 pb-8">
                <div className="w-20 h-20 bg-primary/20 rounded-3xl flex items-center justify-center mx-auto shadow-eco-lg group-hover:rotate-12 transition-all duration-500">
                  <Award className="w-10 h-10 text-primary" />
                </div>
                <div className="text-5xl font-extrabold font-inter mt-6">{members.length}</div>
                <div className="font-inter text-muted-foreground mt-2">Total Certified</div>
              </CardContent>
            </Card>
          </div>

          {/* Search + Filter */}
          <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 mb-12 border border-border/50">
            <div className="flex flex-col lg:flex-row gap-6">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                <Input
                  placeholder="Search by authorized person, organization, or address..."
                  className="pl-12 h-12 font-inter text-base bg-background/80 border-border/50 focus:border-primary/50 transition-colors duration-300"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="flex items-center gap-4">
                <Filter className="text-muted-foreground w-5 h-5" />
                <Select value={selectedTier} onValueChange={setSelectedTier}>
                  <SelectTrigger className="w-full lg:w-56 h-12 font-inter bg-background/80 border-border/50 focus:border-primary/50">
                    <SelectValue placeholder="Filter by tier" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all" className="font-inter">All Tiers</SelectItem>
                    <SelectItem value="platinum" className="font-inter">Platinum</SelectItem>
                    <SelectItem value="gold" className="font-inter">Gold</SelectItem>
                    <SelectItem value="silver" className="font-inter">Silver</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="mt-4 text-sm text-muted-foreground font-inter">
              Showing {filteredMembers.length} of {members.length} certified organizations
            </div>
          </div>

          {/* Companies Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {filteredMembers.length === 0 ?
              (
                <div className="col-span-full text-center py-28">
                  <div className="max-w-lg mx-auto">
                    <div className="w-24 h-24 bg-muted/20 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Search className="w-12 h-12 text-muted-foreground opacity-50" />
                    </div>
                    <h3 className="text-2xl font-extrabold text-foreground mb-3 font-agenor">No building listed in this criteria.</h3>
                    <p className="text-muted-foreground font-inter mb-6">
                      Try changing your search or filter to see more organizations.
                    </p>
                    <Button 
                      variant="outline" 
                      onClick={() => {
                        setSearchTerm("");
                        setSelectedTier("all");
                      }}
                      className="font-inter"
                    >
                      Clear Filters
                    </Button>
                  </div>
                </div>
              )
              :
              filteredMembers.map((member, index) => {
                const tier = tierMap[member["Record ID"] || ""];
                const tierConfig = getTierConfig(tier);

                const certifiedDate = member["Time Created"] || member["certificationDate"];
                const expiryDate = certifiedDate
                  ? new Date(new Date(certifiedDate).setFullYear(new Date(certifiedDate).getFullYear() + 1)).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })
                  : "Not Available";

                return (
                  <Card key={member["Record ID"] || index} className="group shadow-eco hover:shadow-lg transition-all duration-300 border border-border/50">
                    <CardContent className="p-8">
                      <div className="flex items-start justify-between mb-6">
                        <div>
                          <h3 className="text-lg font-semibold text-foreground font-agenor">{member["Operating Name"]}</h3>
                          <p className="text-sm text-muted-foreground font-inter">{member["Industry"]}</p>
                        </div>
                        <div className={`flex items-center gap-2 font-inter px-3 py-1 rounded-md ${tierConfig.bg} ${tierConfig.color} transition-colors duration-300 ${tierConfig.hover}`}>
                          <Award className="w-4 h-4" />
                          {tierConfig.label}
                        </div>
                      </div>
                      <div className="space-y-3 font-inter">
                        <div className="flex items-center text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                          <MapPin className="w-4 h-4 mr-3 text-primary" />
                          <span>{member["Address"]}</span>
                        </div>
                        <div className="flex items-center text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                          <Calendar className="w-4 h-4 mr-3 text-primary" />
                          <span>
                            Certified:{" "}
                            {certifiedDate
                              ? new Date(certifiedDate).toLocaleDateString("en-US", {
                                  year: "numeric",
                                  month: "long",
                                  day: "numeric",
                                })
                              : "Not Available"}
                            <br />
                            Expiry: {expiryDate}
                          </span>
                        </div>
                        <div className="flex items-center text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                          <TrendingUp className="w-4 h-4 mr-3 text-primary" />
                          <span>Record ID: {member["Record ID"] || index + 1}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })
            }
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default PledgeWall;
