import React, { useContext, useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '../../components/ui/switch'
import { toast } from 'sonner'
import { AppContext } from '../../context/AppContext'
import { fetchField_triggers, fetchTemplateCategoris, fetchTemplateTitles, fetchTrigger_values, updateTemplateField } from '../../utils/formbuilder'
import ComboboxComponent from '../../components/combobox-component'
import { ArrowLeftCircle, CircleX } from 'lucide-react'

const EMPTY_FORM = {
    category: '',
    field_title: '',
    field_text: '',
    field_type: '',
    field_required: 0,
    field_options: '',
    field_note: '',
    field_trigger: '',
    trigger_value: '',
    status: 0,
    requirejustification: 0,
    requirerating: 0,
    // Separate state so the "Final score unit" select no longer clobbers field_type
    final_score_unit: '',
    // Appraiser-specific toggles (previously shared with appraisee -> both toggles were bound to the same state)
    appraiser_requirejustification: 0,
    appraiser_requirerating: 0,
}

const TemplateForm = ({ tmp, fld, setFld, isUpdated, setIsUpdated }) => {
    const { token } = useContext(AppContext);

    const [form, setForm] = useState(EMPTY_FORM);
    const [success, setSuccess] = useState();
    const [error, setError] = useState();
    const [adding, setAdding] = useState(false);
    const [triggers, setTriggers] = useState([]);
    const [triggervalues, setTriggervalues] = useState();
    const [categories, setCategories] = useState([]);
    const [titles, setTitles] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    // Helper to update a single field in form state
    const setField = (key) => (value) =>
        setForm(prev => ({ ...prev, [key]: value }));

    const cancelEdit = () => {
        setForm(EMPTY_FORM)
        setFld()
    }

    // ── Sync form state when `fld` changes (edit vs create) ──
    useEffect(() => {
        setForm(fld ? { ...EMPTY_FORM, ...fld } : EMPTY_FORM);
    }, [fld]);

    // ── Handle success side-effects (toast + reset) ──
    useEffect(() => {
        if (!success) return;

        toast.success(`Form field ${fld ? 'updated' : 'created'} successfully!`, {
            className: "!bg-green-700 !text-white !border-white !font-bold",
            descriptionClassName: "!text-green-700",
        });

        setSuccess(undefined);
        setForm(EMPTY_FORM);
        setIsUpdated(Date.now());
    }, [success]);

    // ── Handle error side-effects ──
    useEffect(() => {
        if (!error) return;

        toast.error(JSON.stringify(error), {
            className: "!bg-red-700 !text-white !border-white !font-bold",
            descriptionClassName: "!text-red-700",
        });

        setError(undefined);
    }, [error]);

    // ── Fetch reference data ──
    useEffect(() => {
        if (!tmp?.id) return;
        fetchTemplateCategoris(token, { template_id: tmp.id }, setCategories, setError, setIsLoading);
    }, [isUpdated, tmp?.id]);

    useEffect(() => {
        if (!tmp?.id) return;
        fetchTemplateTitles(token, { template_id: tmp.id }, setTitles, setError, setIsLoading);
    }, [isUpdated, tmp?.id]);

    useEffect(() => {
        if (!tmp?.id) return;
        fetchField_triggers(token, { template_id: tmp.id }, setTriggers, setError, setIsLoading);
    }, [isUpdated, tmp?.id]);

    useEffect(() => {
        if (!tmp?.id || !form.field_trigger) {
            setTriggervalues(undefined);
            return;
        }
        fetchTrigger_values(token, { template_id: tmp.id, field_trigger: form.field_trigger }, setTriggervalues, setError, setIsLoading);
    }, [isUpdated, tmp?.id, form.field_trigger]);

    // ── Toggles ──
    const toggleActive = () => setField('status')(form.status === 1 ? 0 : 1);
    const toggleJustification = () => setField('requirejustification')(form.requirejustification === 1 ? 0 : 1);
    const toggleRating = () => setField('requirerating')(form.requirerating === 1 ? 0 : 1);
    const toggleAppraiserJustification = () => setField('appraiser_requirejustification')(form.appraiser_requirejustification === 1 ? 0 : 1);
    const toggleAppraiserRating = () => setField('appraiser_requirerating')(form.appraiser_requirerating === 1 ? 0 : 1);

    // ── Submit ──
    const handleSubmit = (e) => {
        e.preventDefault();

        if (!window.confirm('Are you sure all your entries are correct?')) return;

        const payload = fld
            ? { id: fld.id, ...form, template_id: tmp.id, is_appraisal: tmp.is_appraisal }
            : { ...form, template_id: tmp.id, is_appraisal: tmp.is_appraisal };

        console.log(payload)

        updateTemplateField(token, payload, setSuccess, setError, setAdding);
    };

    // Normalized check so casing/whitespace differences from the API don't hide the Options block
    // Show options for choice-based field types
    const showsOptions = ['select', 'radio', 'checkbox'].includes(
        String(form.field_type ?? '').trim().toLowerCase()
    );

    return (
        <div className='grid gap-2'>
            <form onSubmit={handleSubmit} className="w-full grid gap-6 pr-4">

                {/* Category */}
                <div className='grid gap-2'>
                    <Label className="text-xs font-extralight">Category <span className='text-red-500 text-xs'>*</span></Label>
                    <div className='grid md:flex md:items-center md:justify-between md:gap-2'>
                        <ComboboxComponent
                            comboOptions={categories}
                            value={form.category}
                            setValue={setField('category')}
                            placeholder={"Search & select field category"}
                            size="small"
                        />
                        <span className='font-extralight'>OR</span>
                        <Input
                            value={form.category}
                            placeholder="Enter field category*"
                            onChange={(e) => setField('category')(e.target.value)}
                            required
                            className="bg-input border-border focus:ring-2 focus:ring-primary/30 focus:border-primary transition rounded-2xl"
                        />
                    </div>
                </div>

                {/* Field grouping */}
                <div className='grid gap-2'>
                    <Label className="text-xs font-extralight">Field grouping <span className='text-red-500 text-xs'>*</span></Label>
                    <div className='grid md:flex md:items-center md:justify-between md:gap-2'>
                        <ComboboxComponent
                            comboOptions={titles}
                            value={form.field_title}
                            setValue={setField('field_title')}
                            placeholder={"Search & select field grouping"}
                            size="small"
                        />
                        <span className='font-extralight'>OR</span>
                        <Input
                            value={form.field_title}
                            placeholder="Enter field grouping*"
                            onChange={(e) => setField('field_title')(e.target.value)}
                            required
                            className="bg-input border-border focus:ring-2 focus:ring-primary/30 focus:border-primary transition rounded-2xl"
                        />
                    </div>
                </div>

                {/* Label + required */}
                <div className='grid md:flex md:items-center md:justify-between md:gap-2'>
                    <div className='w-full md:w-[48%] grid gap-2'>
                        <Label className="text-xs font-extralight">Field label <span className='text-red-500 text-xs'>*</span></Label>
                        <Input
                            value={form.field_text}
                            placeholder="Enter field label...*"
                            onChange={(e) => setField('field_text')(e.target.value)}
                            required
                            className="bg-input border-border focus:ring-2 focus:ring-primary/30 focus:border-primary transition rounded-2xl"
                        />
                    </div>
                </div>

                {/* Type */}
                <div className='grid md:flex md:items-center md:justify-between md:gap-2'>
                    <div className={`w-full ${showsOptions && 'md:w-[48%]'} grid gap-2`}>
                        <Label className="text-xs font-extralight">Field type <span className='text-red-500 text-xs'>*</span></Label>
                        <Select
                            value={form.field_type || undefined}
                            onValueChange={(val) => {
                                if (!val) return;
                                setField('field_type')(val);
                            }}
                        >
                            <SelectTrigger className="bg-input border-border focus:ring-2 focus:ring-primary/30 focus:border-primary transition rounded-2xl">
                                <SelectValue placeholder="Select a field type *" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    <SelectLabel>Field type</SelectLabel>
                                    <SelectItem value="text">text</SelectItem>
                                    <SelectItem value="date">date</SelectItem>
                                    <SelectItem value="number">number</SelectItem>
                                    <SelectItem value="textarea">textarea</SelectItem>
                                    <SelectItem value="select">select</SelectItem>
                                    <SelectItem value="radio">radio</SelectItem>
                                    <SelectItem value="caption">caption</SelectItem>
                                    <SelectItem value="multiselect">multiselect</SelectItem>
                                    <SelectItem value="checkbox">checkbox</SelectItem>
                                    <SelectItem value="none">none</SelectItem>
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                    </div>
                    {/* Options — rendered separately so its mount/unmount doesn't disturb the Select above */}
                    {showsOptions && (
                        <div className='w-full md:w-[48%] grid gap-2'>
                            <Label className="text-xs font-extralight">Options</Label>
                            <Textarea
                                value={form.field_options ?? ''}
                                placeholder="Enter options separated with comma ','"
                                className="bg-input border-border focus:ring-2 focus:ring-primary/30 focus:border-primary transition rounded-2xl"
                                onChange={(e) => setField('field_options')(e.target.value)}
                            />
                        </div>
                    )}
                </div>

                {/* Note + settings */}
                <div className='grid md:flex md:items-center md:justify-between md:gap-4'>
                    <div className='w-full grid gap-2'>
                        <Label className="text-xs font-extralight">Field guide or NOTE (Optional)</Label>
                        <Textarea
                            value={form.field_note ?? ''}
                            placeholder="Enter..."
                            className="bg-input border-border focus:ring-2 focus:ring-primary/30 focus:border-primary transition rounded-2xl"
                            onChange={(e) => setField('field_note')(e.target.value)}
                        />
                    </div>
                </div>
                <div className='grid md:flex md:items-start md:justify-start md:gap-2'>
                    <div className='hidden w-full md:w-[30%] gap-3'>
                        <Label className="text-xs font-extralight">Final score unit</Label>
                        {/* Bound to its OWN state (final_score_unit) so it no longer overwrites field_type */}
                        <Select value={form.final_score_unit} onValueChange={setField('final_score_unit')}>
                            <SelectTrigger className="bg-input border-border focus:ring-2 focus:ring-primary/30 focus:border-primary transition rounded-2xl">
                                <SelectValue placeholder="Select...*" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    <SelectLabel>Final score unit</SelectLabel>
                                    <SelectItem value="Percentage (%)">percentage (%)</SelectItem>
                                    <SelectItem value="Actual numbers">Actual numbers</SelectItem>
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className='w-full md:w-[24%] grid gap-3 border-r-2 border-muted-foreground/20'>
                        <Label className="text-xs font-extralight">Field required <span className='text-red-500 text-xs'>*</span></Label>
                        <RadioGroup
                            value={String(form.field_required ?? '')}
                            className='grid gap-6'
                            onValueChange={setField('field_required')}
                        >
                            <div className="flex items-center gap-4">
                                <RadioGroupItem value="1" id="r1" />
                                <Label htmlFor="r1">required</Label>
                            </div>
                            <div className="flex items-center gap-3">
                                <RadioGroupItem value="0" id="r2" />
                                <Label htmlFor="r2">Not required</Label>
                            </div>
                        </RadioGroup>
                    </div>
                    <div className='w-full md:w-[36%] grid gap-3 border-r-2 border-muted-foreground/20'>
                        <Label className="text-xs font-extralight">Appraisee</Label>
                        <div className='w-full flex items-center gap-2'>
                            <Label className="font-extralight">Justification ?</Label>
                            <Switch
                                id="requirejustification"
                                checked={form.requirejustification === 1}
                                onCheckedChange={toggleJustification}
                                className="data-[state=checked]:bg-accent"
                            />
                            <span>{form.requirejustification === 1 ? 'Yes' : 'No'}</span>
                        </div>
                        <div className='w-full flex items-center gap-2'>
                            <Label className="font-extralight">Rating ?</Label>
                            <Switch
                                id="requirerating"
                                checked={form.requirerating === 1}
                                onCheckedChange={toggleRating}
                                className="data-[state=checked]:bg-accent"
                            />
                            <span>{form.requirerating === 1 ? 'Yes' : 'No'}</span>
                        </div>
                    </div>
                    <div className='w-full md:w-[34%] grid gap-3'>
                        <Label className="text-xs font-extralight">Appraiser</Label>
                        <div className='w-full flex items-center gap-2'>
                            <Label className="font-extralight">Justification ?</Label>
                            {/* Bound to its OWN state (appraiser_requirejustification) and unique id */}
                            <Switch
                                id="appraiser_requirejustification"
                                checked={form.appraiser_requirejustification === 1}
                                onCheckedChange={toggleAppraiserJustification}
                                className="data-[state=checked]:bg-accent"
                            />
                            <span>{form.appraiser_requirejustification === 1 ? 'Yes' : 'No'}</span>
                        </div>
                        <div className='w-full flex items-center gap-2'>
                            <Label className="font-extralight">Rating ?</Label>
                            {/* Bound to its OWN state (appraiser_requirerating) and unique id */}
                            <Switch
                                id="appraiser_requirerating"
                                checked={form.appraiser_requirerating === 1}
                                onCheckedChange={toggleAppraiserRating}
                                className="data-[state=checked]:bg-accent"
                            />
                            <span>{form.appraiser_requirerating === 1 ? 'Yes' : 'No'}</span>
                        </div>
                    </div>
                </div>

                {/* Trigger + trigger value */}
                <div className='grid md:flex md:items-center md:justify-between md:gap-2'>
                    <div className='w-full md:w-[48%] grid gap-2'>
                        <Label className="text-xs font-extralight">Field trigger</Label>
                        <ComboboxComponent
                            comboOptions={triggers}
                            value={form.field_trigger}
                            setValue={setField('field_trigger')}
                            placeholder={"Search & select field trigger"}
                            size="small"
                        />
                    </div>
                    {form.field_trigger && (
                        <div className='w-full md:w-[48%] grid gap-2'>
                            <Label className="text-xs font-extralight">Trigger value</Label>
                            <Select
                                value={form.trigger_value}
                                onValueChange={setField('trigger_value')}
                                required
                            >
                                <SelectTrigger className="bg-input border-border focus:ring-2 focus:ring-primary/30 focus:border-primary transition rounded-2xl">
                                    <SelectValue placeholder="Select a trigger value *" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectGroup>
                                        <SelectLabel>Trigger value</SelectLabel>
                                        {triggervalues && triggervalues.split(",").map((val, index) => (
                                            <SelectItem key={index} value={val}>{val}</SelectItem>
                                        ))}
                                    </SelectGroup>
                                </SelectContent>
                            </Select>
                        </div>
                    )}
                </div>

                {/* Status + submit */}
                <div className='grid md:flex md:items-center md:justify-between md:gap-2'>
                    {fld && (
                        <div className='flex items-center gap-4'>
                            <div className="flex items-center space-x-2">
                                <Switch
                                    id="status"
                                    checked={form.status === 1}
                                    onCheckedChange={toggleActive}
                                    className="data-[state=checked]:bg-accent"
                                />
                                <span>{form.status === 1 ? 'Enabled' : 'Disabled'}</span>
                            </div>
                            <Button
                                className="w-full bg-red-600 hover:bg-red-700 font-semibold transition disabled:opacity-70 rounded-2xl"
                                onClick={() => cancelEdit()}
                            >
                                <div className='flex items-center gap-1'>
                                    <CircleX />
                                    <span>Cancel edit</span>
                                </div>
                            </Button>
                        </div>
                    )}

                    <Button
                        type="submit"
                        disabled={adding}
                        className="w-full md:w-[48%] bg-gradient-to-br from-accent to-brand hover:from-accent/70 hover:to-brand/70 font-semibold transition disabled:opacity-70 rounded-2xl"
                    >
                        {adding ? (
                            <span className="flex items-center gap-2">
                                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                </svg>
                                {fld ? "Updating..." : "Submitting..."}
                            </span>
                        ) : (fld ? "Update" : "Submit")}
                    </Button>
                </div>
            </form>
        </div>
    );
};

export default TemplateForm;