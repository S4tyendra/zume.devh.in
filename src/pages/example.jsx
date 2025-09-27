'use client';

import * as React from 'react';
import { Highlight, HighlightItem } from '@/components/animate-ui/primitives/effects/highlight';
import {
    AlertCircle,
    Archive,
    ArrowRight,
    ChevronDown,
    ChevronRight,
    Code2,
    Command,
    CreditCard,
    File,
    FileText,
    Folder,
    Github,
    Home,
    LifeBuoy,
    LogOut,
    Mail,
    MessageSquare,
    Moon,
    Plus,
    PlusCircle,
    Settings,
    Sun,
    User,
    UserPlus,
    Users,
    Terminal,
    Server,
    Network,
    Database,
    Calendar,
    Wallet,
    Settings2,
    BarChart,
    Ban,
    X,
    IdCard,
} from 'lucide-react';

// --- UI Components ---
import { Button as UIButton } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';

// --- Animate UI: Components ---
import { Code, CodeHeader, CodeBlock } from '@/components/animate-ui/components/animate/code';
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from '@/components/animate-ui/components/animate/tooltip';
import { Button } from '@/components/animate-ui/components/buttons/button';
import { CopyButton } from '@/components/animate-ui/components/buttons/copy';
import { IconButton } from '@/components/animate-ui/components/buttons/icon';
import { RippleButton } from '@/components/animate-ui/components/buttons/ripple';
import { ThemeTogglerButton } from '@/components/animate-ui/components/buttons/theme-toggler';
import { ManagementBar } from '@/components/animate-ui/components/community/management-bar';
import { PinList } from '@/components/animate-ui/components/community/pin-list';

// --- Animate UI: Radix Components ---
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from '@/components/animate-ui/components/radix/alert-dialog';
import { Checkbox } from '@/components/animate-ui/components/radix/checkbox';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogClose,
    DialogFooter
} from '@/components/animate-ui/components/radix/dialog';
import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuCheckboxItem,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuShortcut,
    DropdownMenuSub,
    DropdownMenuSubTrigger,
    DropdownMenuSubContent,
} from '@/components/animate-ui/components/radix/dropdown-menu';
import { Files, FolderItem, FolderTrigger, FolderContent, FileItem, SubFiles } from '@/components/animate-ui/components/radix/files';
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@/components/animate-ui/components/radix/hover-card';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/animate-ui/components/radix/popover';
import { Progress } from '@/components/animate-ui/components/radix/progress';
import { RadioGroup, RadioGroupItem } from '@/components/animate-ui/components/radix/radio-group';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/animate-ui/components/radix/sheet';
import {
    SidebarProvider,
    Sidebar,
    SidebarTrigger,
    SidebarInset,
    SidebarHeader,
    SidebarContent,
    SidebarFooter,
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuButton,
    SidebarMenuAction,
    useSidebar,
} from '@/components/animate-ui/components/radix/sidebar';
import { Switch } from '@/components/animate-ui/components/radix/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/animate-ui/components/radix/tabs';
import { ToggleGroup, ToggleGroupItem } from '@/components/animate-ui/components/radix/toggle-group';
import { Toggle } from '@/components/animate-ui/components/radix/toggle';

// --- Animate UI: Primitives ---
import { AutoHeight } from '@/components/animate-ui/primitives/effects/auto-height';
import { Blur } from '@/components/animate-ui/primitives/effects/blur';
import { Particles, ParticlesEffect } from '@/components/animate-ui/primitives/effects/particles';
import { Shine } from '@/components/animate-ui/primitives/effects/shine';
import { GradientText } from '@/components/animate-ui/primitives/texts/gradient';
import { MorphingText } from '@/components/animate-ui/primitives/texts/morphing';
import { ShimmeringText } from '@/components/animate-ui/primitives/texts/shimmering';
import { SlidingNumber } from '@/components/animate-ui/primitives/texts/sliding-number';

// Helper component for structuring the showcase
const ShowcaseSection = ({ title, children, code, description }) => (
    <div className="w-full max-w-5xl p-4 my-8 border bg-card text-card-foreground rounded-xl shadow-lg">
        <div className="p-2">
            <h2 className="text-2xl font-bold">{title}</h2>
            {description && <p className="text-muted-foreground mt-1">{description}</p>}
        </div>
        <div className="p-8 my-4 border rounded-lg bg-background flex items-center justify-center min-h-[150px] flex-wrap gap-4 overflow-x-auto">
            {children}
        </div>
        <Code code={code}>
            <CodeHeader copyButton icon={Code2}>
                React Snippet
            </CodeHeader>
            <CodeBlock className="max-h-[400px]" />
        </Code>
    </div>
);

// Sidebar Component to be used in the layout
const AppSidebar = () => {
    const { state } = useSidebar();
    return (
        <Sidebar>
            <SidebarHeader>
                <div className="flex items-center gap-2">
                    <div className="bg-primary text-primary-foreground flex items-center justify-center size-8 rounded-lg">
                        <Command />
                    </div>
                    <span className="font-semibold group-data-[collapsible=icon]:hidden">Animate UI</span>
                </div>
            </SidebarHeader>
            <SidebarContent>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton tooltip={{ children: 'Home' }} isActive>
                            <Home />
                            <span>Home</span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                        <SidebarMenuButton tooltip={{ children: 'Settings' }}>
                            <Settings />
                            <span>Settings</span>
                        </SidebarMenuButton>
                        <SidebarMenuAction tooltip={{ children: 'New' }}>
                            <Plus className="size-3.5" />
                        </SidebarMenuAction>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                        <SidebarMenuButton tooltip={{ children: 'Profile' }}>
                            <User />
                            <span>Profile</span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarContent>
            <SidebarFooter className="group-data-[collapsible=icon]:p-2 group-data-[collapsible=icon]:items-center">
                <Separator />
                <div className="flex items-center gap-2">
                    <img src="https://avatar.vercel.sh/acme" alt="User" className="size-8 rounded-full" />
                    <div className="flex flex-col group-data-[collapsible=icon]:hidden">
                        <span className="text-sm font-medium">Acme Inc.</span>
                        <span className="text-xs text-muted-foreground">Free Plan</span>
                    </div>
                </div>
            </SidebarFooter>
        </Sidebar>
    );
};


export default function ComponentShowcase() {
    // State for controlled components
    const [progress, setProgress] = React.useState(13);
    const [checked, setChecked] = React.useState(true);
    const [radioValue, setRadioValue] = React.useState('comfortable');
    const [toggleGroupValue, setToggleGroupValue] = React.useState(["bold"]);

    React.useEffect(() => {
        const timer = setTimeout(() => setProgress(66), 500);
        return () => clearTimeout(timer);
    }, []);

    const pinListData = [
        { id: '1', name: 'Server Deployment', info: 'Track progress', icon: Server, pinned: true },
        { id: '2', name: 'Network Status', info: 'View real-time data', icon: Network, pinned: false },
        { id: '3', name: 'Database Backup', info: 'Scheduled for tonight', icon: Database, pinned: true },
        { id: '4', name: 'Calendar Events', info: 'Next meeting in 2 hours', icon: Calendar, pinned: false },
        { id: '5', name: 'User Management', info: '3 new sign-ups', icon: Users, pinned: false },
    ];

    return (
        <SidebarProvider>
            <div className="flex w-full">
                <AppSidebar />
                <SidebarInset>
                    <div className="flex flex-col items-center p-4 md:p-8 bg-muted/30 dark:bg-background/80 w-full min-h-screen">
                        <header className="w-full max-w-5xl mb-12 flex items-center justify-between">
                            <div>
                                <h1 className="text-4xl font-extrabold tracking-tight">Component Showcase</h1>
                                <p className="text-muted-foreground mt-2">A preview of all available components with copy-paste snippets.</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <SidebarTrigger className="md:hidden" />
                                <ThemeTogglerButton variant="outline" size="icon" />
                            </div>
                        </header>


                        {/* --- Standard UI Components --- */}
                        <ShowcaseSection
                            title="Standard UI Components"
                            description="Basic, un-animated components from /components/ui."
                            code={`import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';

<div className="flex flex-col w-full max-w-sm gap-4">
    <div className="flex gap-2">
        <UIButton>Default</UIButton>
        <UIButton variant="destructive">Destructive</UIButton>
        <UIButton variant="outline">Outline</UIButton>
    </div>
    <Input placeholder="Enter your email..." />
    <div className="flex items-center gap-2">
        <p>Text</p>
        <Separator orientation="vertical" className="h-5" />
        <p>More Text</p>
    </div>
    <div className="flex items-center space-x-4">
        <Skeleton className="h-12 w-12 rounded-full" />
        <div className="space-y-2">
            <Skeleton className="h-4 w-[250px]" />
            <Skeleton className="h-4 w-[200px]" />
        </div>
    </div>
</div>`}>
                            <div className="flex flex-col w-full max-w-sm gap-4">
                                <div className="flex gap-2">
                                    <UIButton>Default</UIButton>
                                    <UIButton variant="destructive">Destructive</UIButton>
                                    <UIButton variant="outline">Outline</UIButton>
                                </div>
                                <Input placeholder="Enter your email..." />
                                <div className="flex items-center gap-2">
                                    <p>Text</p>
                                    <Separator orientation="vertical" className="h-5" />
                                    <p>More Text</p>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <Skeleton className="h-12 w-12 rounded-full" />
                                    <div className="space-y-2">
                                        <Skeleton className="h-4 w-[250px]" />
                                        <Skeleton className="h-4 w-[200px]" />
                                    </div>
                                </div>
                            </div>
                        </ShowcaseSection>

                        {/* --- Animated Buttons --- */}
                        <ShowcaseSection
                            title="Animated Buttons"
                            description="Interactive buttons from animate-ui with various effects."
                            code={`import { Button } from '@/components/animate-ui/components/buttons/button';
import { CopyButton } from '@/components/animate-ui/components/buttons/copy';
import { IconButton } from '@/components/animate-ui/components/buttons/icon';
import { RippleButton } from '@/components/animate-ui/components/buttons/ripple';
import { Github, Plus } from 'lucide-react';

// Animated Button (scale on hover/tap)
<Button variant="outline">
    <Github /> Animated Button
</Button>

// Ripple Button
<RippleButton variant="default">
    Ripple Effect
</RippleButton>

// Icon Button (particle effect)
<IconButton variant="secondary" size="icon">
    <Plus />
</IconButton>

// Copy Button (icon morph)
<CopyButton content="npm i animate-ui" variant="ghost" size="icon" />
`}>
                            <Button variant="outline"><Github /> Animated Button</Button>
                            <RippleButton variant="default">Ripple Effect</RippleButton>
                            <IconButton variant="secondary" size="icon"><Plus /></IconButton>
                            <CopyButton content="npm i animate-ui" variant="ghost" size="icon" />
                        </ShowcaseSection>

                        {/* --- Text Effects --- */}
                        <ShowcaseSection
                            title="Text Effects"
                            description="Primitives for creating dynamic and engaging text animations."
                            code={`import { GradientText } from '@/components/animate-ui/primitives/texts/gradient';
import { MorphingText } from '@/components/animate-ui/primitives/texts/morphing';
import { ShimmeringText } from '@/components/animate-ui/primitives/texts/shimmering';
import { SlidingNumber } from '@/components/animate-ui/primitives/texts/sliding-number';

// Gradient Text
<GradientText text="Stunning Gradients" className="text-2xl font-bold" />

// Shimmering Text
<ShimmeringText text="Shimmering Effect" className="text-2xl font-bold" />

// Morphing Text
<MorphingText
    text={["Build.", "Ship.", "Impress."]}
    className="text-2xl font-bold"
    loop
/>

// Sliding Number
<div className="flex items-baseline gap-2">
    <span className="text-2xl font-bold">$</span>
    <SlidingNumber
        number={1234.56}
        fromNumber={0}
        inView
        className="text-2xl font-bold"
        decimalPlaces={2}
        thousandSeparator=","
    />
</div>
`}>
                            <div className="flex flex-col gap-6 items-center">
                                <GradientText text="Stunning Gradients" className="text-2xl font-bold" />
                                <ShimmeringText text="Shimmering Effect" className="text-2xl font-bold" />
                                <MorphingText text={["Build.", "Ship.", "Impress."]} className="text-2xl font-bold" loop />
                                <div className="flex items-baseline gap-1">
                                    <span className="text-2xl font-bold">$</span>
                                    <SlidingNumber number={1234.56} fromNumber={0} inView className="text-2xl font-bold" decimalPlaces={2} thousandSeparator="," />
                                </div>
                            </div>
                        </ShowcaseSection>

                        {/* --- General Effects --- */}
                        <ShowcaseSection
                            title="General Effects"
                            description="Wrappers to add visual effects like blur, shine, and particles to any component."
                            code={`import { Blur } from '@/components/animate-ui/primitives/effects/blur';
import { Particles, ParticlesEffect } from '@/components/animate-ui/primitives/effects/particles';
import { Shine } from '@/components/animate-ui/primitives/effects/shine';

// Blur In
<Blur inView>
    <div className="bg-primary text-primary-foreground p-4 rounded-lg">Blur In on View</div>
</Blur>

// Shine Effect
<Shine asChild enableOnHover>
    <button className="bg-secondary text-secondary-foreground px-4 py-2 rounded-lg">
        Hover to Shine
    </button>
</Shine>

// Particle Effect
<Particles asChild animate>
    <button className="bg-destructive text-destructive-foreground px-4 py-2 rounded-lg">
        Click Me for Particles
        <ParticlesEffect className="bg-white size-1 rounded-full" />
    </button>
</Particles>
`}>
                            <Blur inView>
                                <div className="bg-primary text-primary-foreground p-4 rounded-lg">Blur In on View</div>
                            </Blur>
                            <Shine asChild enableOnHover>
                                <button className="bg-secondary text-secondary-foreground px-4 py-2 rounded-lg">
                                    Hover to Shine
                                </button>
                            </Shine>
                            <Particles asChild animate>
                                <button className="bg-destructive text-destructive-foreground px-4 py-2 rounded-lg">
                                    Click Me for Particles
                                    <ParticlesEffect className="bg-white size-1 rounded-full" />
                                </button>
                            </Particles>
                        </ShowcaseSection>

                        {/* --- Dialogs & Modals --- */}
                        <ShowcaseSection
                            title="Dialogs, Sheets & Alerts"
                            description="Components for overlaying content, such as modals, side panels, and confirmation dialogs."
                            code={`// Dialog
<Dialog>
  <DialogTrigger asChild><Button variant="outline">Open Dialog</Button></DialogTrigger>
  <DialogContent>
    <DialogHeader><DialogTitle>Dialog Title</DialogTitle></DialogHeader>
    <p>This is the content of the dialog.</p>
  </DialogContent>
</Dialog>

// Sheet
<Sheet>
  <SheetTrigger asChild><Button variant="outline">Open Sheet</Button></SheetTrigger>
  <SheetContent>
    <SheetHeader><SheetTitle>Sheet Title</SheetTitle></SheetHeader>
    <p>This is a sheet, a side panel.</p>
  </SheetContent>
</Sheet>

// Alert Dialog
<AlertDialog>
  <AlertDialogTrigger asChild><Button variant="destructive">Delete Account</Button></AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader><AlertDialogTitle>Are you sure?</AlertDialogTitle></AlertDialogHeader>
    <AlertDialogDescription>This action cannot be undone.</AlertDialogDescription>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction>Continue</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>
`}>
                            <Dialog>
                                <DialogTrigger asChild><Button variant="outline">Open Dialog</Button></DialogTrigger>
                                <DialogContent>
                                    <DialogHeader><DialogTitle>Dialog Title</DialogTitle></DialogHeader>
                                    <p>This is the content of the dialog.</p>
                                    <DialogFooter>
                                        <DialogClose asChild>
                                            <Button variant="primary">Close</Button>
                                        </DialogClose>
                                    </DialogFooter>
                                </DialogContent>
                            </Dialog>
                            <Sheet>
                                <SheetTrigger asChild><Button variant="outline">Open Sheet</Button></SheetTrigger>
                                <SheetContent>
                                    <SheetHeader><SheetTitle>Sheet Title</SheetTitle></SheetHeader>
                                    <p>This is a sheet, a side panel.</p>
                                </SheetContent>
                            </Sheet>
                            <AlertDialog>
                                <AlertDialogTrigger asChild><Button variant="destructive">Delete Account</Button></AlertDialogTrigger>
                                <AlertDialogContent>
                                    <AlertDialogHeader><AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle></AlertDialogHeader>
                                    <AlertDialogDescription>This action cannot be undone. This will permanently delete your account and remove your data from our servers.</AlertDialogDescription>
                                    <AlertDialogFooter>
                                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                                        <AlertDialogAction>Continue</AlertDialogAction>
                                    </AlertDialogFooter>
                                </AlertDialogContent>
                            </AlertDialog>
                        </ShowcaseSection>

                        {/* --- Interactive Elements --- */}
                        <ShowcaseSection
                            title="Interactive Elements"
                            description="A collection of interactive form controls and stateful components."
                            code={`// Checkbox
<div className="flex items-center space-x-2">
  <Checkbox id="terms" checked={checked} onCheckedChange={setChecked} />
  <label htmlFor="terms">Accept terms and conditions</label>
</div>

// Switch
<div className="flex items-center space-x-2">
  <Switch id="airplane-mode" startIcon={<Sun />} endIcon={<Moon />} />
  <label htmlFor="airplane-mode">Theme</label>
</div>

// Radio Group
<RadioGroup defaultValue="comfortable" onValueChange={setRadioValue}>
  <div className="flex items-center space-x-2">
    <RadioGroupItem value="default" id="r1" />
    <label htmlFor="r1">Default</label>
  </div>
  {/* ... more items ... */}
</RadioGroup>

// Progress Bar
<Progress value={progress} className="w-[60%]" />

// Toggle
<Toggle aria-label="Toggle bold"><Bold /></Toggle>

// Toggle Group
<ToggleGroup type="multiple" value={toggleGroupValue} onValueChange={setToggleGroupValue}>
  <ToggleGroupItem value="bold"><Bold /></ToggleGroupItem>
  {/* ... more items ... */}
</ToggleGroup>
`}>
                            <div className="flex flex-col gap-6 items-start">
                                <div className="flex items-center space-x-2">
                                    <Checkbox id="terms" checked={checked} onCheckedChange={setChecked} />
                                    <label htmlFor="terms" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                        Accept terms and conditions
                                    </label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <Switch id="airplane-mode" startIcon={<Sun />} endIcon={<Moon />} />
                                    <label htmlFor="airplane-mode">Theme</label>
                                </div>
                                <RadioGroup value={radioValue} onValueChange={setRadioValue}>
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="default" id="r1" />
                                        <label htmlFor="r1">Default</label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="comfortable" id="r2" />
                                        <label htmlFor="r2">Comfortable</label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="compact" id="r3" />
                                        <label htmlFor="r3">Compact</label>
                                    </div>
                                </RadioGroup>
                                <Progress value={progress} className="w-full" />
                                <ToggleGroup type="multiple" value={toggleGroupValue} onValueChange={setToggleGroupValue} variant="outline">
                                    <ToggleGroupItem value="bold" aria-label="Toggle bold"><i className="i-lucide-bold" /></ToggleGroupItem>
                                    <ToggleGroupItem value="italic" aria-label="Toggle italic"><i className="i-lucide-italic" /></ToggleGroupItem>
                                    <ToggleGroupItem value="underline" aria-label="Toggle underline"><i className="i-lucide-underline" /></ToggleGroupItem>
                                </ToggleGroup>
                            </div>
                        </ShowcaseSection>

                        {/* --- Popovers & Menus --- */}
                        <ShowcaseSection
                            title="Popovers & Menus"
                            description="Display content on top of other elements, like tooltips, dropdowns, and hover cards."
                            code={`// Dropdown Menu
<DropdownMenu>
  <DropdownMenuTrigger asChild><Button variant="outline">Open Menu <ChevronDown /></Button></DropdownMenuTrigger>
  <DropdownMenuContent className="w-56">
    <DropdownMenuLabel>My Account</DropdownMenuLabel>
    <DropdownMenuSeparator />
    <DropdownMenuGroup>
      <DropdownMenuItem><User className="mr-2 h-4 w-4" /><span>Profile</span></DropdownMenuItem>
      {/* ... more items ... */}
    </DropdownMenuGroup>
  </DropdownMenuContent>
</DropdownMenu>

// Popover
<Popover>
  <PopoverTrigger asChild><Button variant="outline">Open Popover</Button></PopoverTrigger>
  <PopoverContent className="w-80">Popover Content Here</PopoverContent>
</Popover>

// Hover Card
<HoverCard>
  <HoverCardTrigger asChild><Button variant="link">@nextjs</Button></HoverCardTrigger>
  <HoverCardContent className="w-80">
    <div className="flex justify-between space-x-4">
        {/* ... content ... */}
    </div>
  </HoverCardContent>
</HoverCard>

// Tooltip
<TooltipProvider>
    <Tooltip>
        <TooltipTrigger asChild><Button variant="outline" size="icon"><Plus /></Button></TooltipTrigger>
        <TooltipContent><p>Add new item</p></TooltipContent>
    </Tooltip>
</TooltipProvider>
`}>
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild><Button variant="outline">Open Menu <ChevronDown /></Button></DropdownMenuTrigger>
                                <DropdownMenuContent className="w-56">
                                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuGroup>
                                        <DropdownMenuItem><User className="mr-2 h-4 w-4" /><span>Profile</span><DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut></DropdownMenuItem>
                                        <DropdownMenuItem><CreditCard className="mr-2 h-4 w-4" /><span>Billing</span><DropdownMenuShortcut>⌘B</DropdownMenuShortcut></DropdownMenuItem>
                                        <DropdownMenuItem><Settings className="mr-2 h-4 w-4" /><span>Settings</span><DropdownMenuShortcut>⌘S</DropdownMenuShortcut></DropdownMenuItem>
                                    </DropdownMenuGroup>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem><LogOut className="mr-2 h-4 w-4" /><span>Log out</span><DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut></DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                            <Popover>
                                <PopoverTrigger asChild><Button variant="outline">Open Popover</Button></PopoverTrigger>
                                <PopoverContent className="w-80">
                                    <div className="grid gap-4">
                                        <div className="space-y-2"><h4 className="font-medium leading-none">Dimensions</h4><p className="text-sm text-muted-foreground">Set the dimensions for the layer.</p></div>
                                    </div>
                                </PopoverContent>
                            </Popover>
                            <HoverCard>
                                <HoverCardTrigger asChild><Button variant="link">@nextjs</Button></HoverCardTrigger>
                                <HoverCardContent className="w-80">
                                    <div className="flex justify-between space-x-4">
                                        <div className="space-y-1">
                                            <h4 className="text-sm font-semibold">@nextjs</h4>
                                            <p className="text-sm">The React Framework – created and maintained by @vercel.</p>
                                        </div>
                                    </div>
                                </HoverCardContent>
                            </HoverCard>
                            <TooltipProvider>
                                <Tooltip sideOffset={5}>
                                    <TooltipTrigger asChild><Button variant="outline" size="icon"><Plus /></Button></TooltipTrigger>
                                    <TooltipContent><p>Add new item</p></TooltipContent>
                                </Tooltip>
                            </TooltipProvider>
                        </ShowcaseSection>

                        {/* --- Tabs & Files --- */}
                        <ShowcaseSection
                            title="Tabs & File Trees"
                            description="Organize content with animated tabs and interactive file explorers."
                            code={`// Tabs
<Tabs defaultValue="account" className="w-[400px]">
  <TabsList>
    <TabsTrigger value="account">Account</TabsTrigger>
    <TabsTrigger value="password">Password</TabsTrigger>
  </TabsList>
  <TabsContent value="account">Account content.</TabsContent>
  <TabsContent value="password">Password content.</TabsContent>
</Tabs>

// Files
<Files className="w-full max-w-sm rounded-lg border">
    <FolderItem value="folder-1">
        <FolderTrigger>components</FolderTrigger>
        <FolderContent>
            <FileItem>button.jsx</FileItem>
            <FileItem>dialog.jsx</FileItem>
        </FolderContent>
    </FolderItem>
    <FileItem>index.js</FileItem>
</Files>
`}>
                            <Tabs defaultValue="account" className="w-[400px]">
                                <TabsList>
                                    <TabsTrigger value="account">Account</TabsTrigger>
                                    <TabsTrigger value="password">Password</TabsTrigger>
                                </TabsList>
                                <TabsContent value="account" className="p-4 border-t">Make changes to your account here.</TabsContent>
                                <TabsContent value="password" className="p-4 border-t">Change your password here.</TabsContent>
                            </Tabs>
                            <Files className="w-full max-w-xs rounded-lg border" defaultOpen={['folder-1']}>
                                <FolderItem value="folder-1">
                                    <FolderTrigger>components</FolderTrigger>
                                    <FolderContent>
                                        <FileItem>button.jsx</FileItem>
                                        <FileItem>dialog.jsx</FileItem>
                                        <FolderItem value="folder-2">
                                            <FolderTrigger>ui</FolderTrigger>
                                            <FolderContent>
                                                <FileItem>input.jsx</FileItem>
                                            </FolderContent>
                                        </FolderItem>
                                    </FolderContent>
                                </FolderItem>
                                <FileItem>index.js</FileItem>
                            </Files>
                        </ShowcaseSection>

                        {/* --- Complex Components --- */}
                        <ShowcaseSection
                            title="Complex Layout Components"
                            description="Advanced, multi-part components for building application UIs."
                            code={`// ManagementBar
<ManagementBar />

// PinList
const pinListData = [
    { id: '1', name: 'Server Deployment', icon: Server, pinned: true },
    { id: '2', name: 'Network Status', icon: Network, pinned: false },
    // ... more items
];
<PinList items={pinListData} className="w-full max-w-sm" />
`}>
                            <div className="flex flex-col gap-8 w-full items-center">
                                <ManagementBar />
                                <PinList items={pinListData} className="w-full max-w-sm" />
                            </div>
                        </ShowcaseSection>

                        <ShowcaseSection
                            title="Highlight Primitive"
                            description="A flexible primitive for creating animated highlights that follow user interaction."
                            code={`import { Highlight, HighlightItem } from '@/components/animate-ui/primitives/effects/highlight';

<Highlight
  hover
  className="bg-accent rounded-md p-2 flex flex-col gap-1 w-full max-w-xs"
>
  <HighlightItem>
    <div className="p-2 cursor-pointer">Dashboard</div>
  </HighlightItem>
  <HighlightItem>
    <div className="p-2 cursor-pointer">Projects</div>
  </HighlightItem>
  <HighlightItem>
    <div className="p-2 cursor-pointer">Settings</div>
  </HighlightItem>
</Highlight>
`}>
                            <Highlight hover className="bg-muted/50 rounded-md p-1 w-full max-w-xs">
                                <HighlightItem activeClassName="bg-background shadow rounded-[6px]">
                                    <div className="p-2 cursor-pointer text-sm">Dashboard</div>
                                </HighlightItem>
                                <HighlightItem activeClassName="bg-background shadow rounded-[6px]">
                                    <div className="p-2 cursor-pointer text-sm">Projects</div>
                                </HighlightItem>
                                <HighlightItem activeClassName="bg-background shadow rounded-[6px]">
                                    <div className="p-2 cursor-pointer text-sm">Settings</div>
                                </HighlightItem>
                            </Highlight>
                        </ShowcaseSection>
                        <ShowcaseSection
                            title="AutoHeight"
                            description="A wrapper that smoothly animates height changes when its content size changes."
                            code={`import { AutoHeight } from '@/components/animate-ui/primitives/effects/auto-height';
const [isOpen, setIsOpen] = React.useState(false);

<div className="w-full max-w-sm">
  <Button onClick={() => setIsOpen(!isOpen)}>Toggle Content</Button>
  <AutoHeight>
    {isOpen && (
      <div className="mt-2 p-4 border rounded-md">
        This content appeared and the container height animated smoothly to accommodate it.
      </div>
    )}
  </AutoHeight>
</div>
`}>
                            <div className="w-full max-w-sm">
                                <Button onClick={() => {
                                    const [isOpen, setIsOpen] = React.useState(false);
                                    setIsOpen(!isOpen)
                                }}>Toggle Content</Button>
                                <AutoHeight>
                                    {/* Note: State management for this live preview is simplified */}
                                    {true && (
                                        <div className="mt-2 p-4 border rounded-md bg-background">
                                            This container's height animated smoothly. Close and open it again.
                                        </div>
                                    )}
                                </AutoHeight>
                            </div>
                        </ShowcaseSection>
                    </div>
                </SidebarInset>
            </div>
        </SidebarProvider>
    );
}