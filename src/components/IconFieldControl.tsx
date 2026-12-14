import React, {useId, useState} from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ButtonBase from '@mui/material/ButtonBase';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import CloseIcon from '@mui/icons-material/Close';
import GridViewIcon from '@mui/icons-material/GridView';
import PermMediaIcon from '@mui/icons-material/PermMedia';

export interface IconFieldOption {
    label: string;
    url: string;
}

export interface IconFieldControlProps {
    disabled?: boolean;
    error?: string;
    helpText?: React.ReactNode;
    icons?: readonly IconFieldOption[];
    id?: string;
    inputProps?: React.InputHTMLAttributes<HTMLInputElement>;
    label: string;
    name: string;
    onChange: (url: string) => void;
    placeholder?: string;
    selectMedia?: (onSelect: (url: string) => void) => void;
    text?: {chooseMarker?: string; close?: string; mediaLibrary?: string; useMedia?: string};
    value: string;
}

/** Edit an image URL or choose an image using the supplied catalog or media picker. */
export function IconFieldControl({
    disabled,
    error,
    helpText,
    icons = [],
    id,
    inputProps,
    label,
    name,
    onChange,
    placeholder,
    selectMedia,
    text,
    value,
}: IconFieldControlProps): JSX.Element {
    const [selectorOpen, setSelectorOpen] = useState(false);
    const titleId = useId();
    const chooseMarker = text?.chooseMarker ?? 'Choose marker';
    const close = text?.close ?? 'Close';
    const mediaLibrary = text?.mediaLibrary ?? 'Media Library';
    const useMedia = text?.useMedia ?? 'Use this image';

    return (
        <Stack spacing={ 1.25 }>
            <TextField
                id={ id }
                disabled={ disabled }
                error={ Boolean( error ) }
                fullWidth
                helperText={ error || helpText }
                name={ name }
                onChange={ ( event ) => onChange( event.target.value ) }
                label={ label }
                placeholder={ placeholder }
                slotProps={ { htmlInput: inputProps } }
                value={ value }
            />
            <Stack
                direction="row"
                sx={{
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 1
                }}>
                <Button
                    disabled={ disabled || ! selectMedia }
                    onClick={ () => selectMedia?.( onChange ) }
                    startIcon={ <PermMediaIcon /> }
                    type="button"
                    variant="outlined"
                >
                    { mediaLibrary }
                </Button>
                <Button
                    disabled={ disabled || icons.length === 0 }
                    onClick={ () => setSelectorOpen( true ) }
                    startIcon={ <GridViewIcon /> }
                    type="button"
                    variant="outlined"
                >
                    { chooseMarker }
                </Button>
                { value !== '' && (
                    <Box
                        component="img"
                        alt={ `${ label } preview` }
                        src={ value }
                        sx={ {
                            height: 40,
                            ml: 0.5,
                            objectFit: 'contain',
                            width: 40,
                        } }
                    />
                ) }
            </Stack>
            <Dialog
                aria-labelledby={ titleId }
                fullWidth
                maxWidth="md"
                onClose={ () => setSelectorOpen( false ) }
                open={ selectorOpen }
            >
                <DialogTitle
                    component="div"
                    id={ titleId + '-header' }
                    sx={ {
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                    } }
                >
                    <Typography component="h2" id={ titleId } variant="h6">
                        { chooseMarker }
                    </Typography>
                    <IconButton
                        aria-label={ close }
                        onClick={ () => setSelectorOpen( false ) }
                        title={ close }
                    >
                        <CloseIcon />
                    </IconButton>
                </DialogTitle>
                <DialogContent dividers>
                    <Box
                        sx={ {
                            display: 'grid',
                            gap: 1,
                            gridTemplateColumns:
                                'repeat(auto-fill, minmax(64px, 1fr))',
                        } }
                    >
                        { icons.map( ( icon ) => (
                            <ButtonBase
                                aria-label={ `${ useMedia }: ${ icon.label }` }
                                aria-pressed={ value === icon.url }
                                disabled={ disabled }
                                key={ icon.url }
                                onClick={ () => {
                                    onChange( icon.url );
                                    setSelectorOpen( false );
                                } }
                                sx={ {
                                    border: 1,
                                    borderColor:
                                        value === icon.url
                                            ? 'primary.main'
                                            : 'divider',
                                    borderRadius: 1,
                                    minHeight: 64,
                                    p: 1,
                                } }
                                title={ icon.label }
                            >
                                <Box
                                    component="img"
                                    alt=""
                                    src={ icon.url }
                                    sx={ {
                                        height: 40,
                                        objectFit: 'contain',
                                        width: 40,
                                    } }
                                />
                            </ButtonBase>
                        ) ) }
                    </Box>
                </DialogContent>
            </Dialog>
        </Stack>
    );
}
