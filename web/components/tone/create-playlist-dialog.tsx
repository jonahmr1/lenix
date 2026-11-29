'use client'

import { useApp } from '@/app/tone/provider'
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Field, FieldLabel } from '@/components/ui/field'
import { toast } from 'sonner'
import { createPlaylist } from '@/lib/tone/playlist-actions'

export function CreatePlaylistDialog() {
  const { state, setState } = useApp()
  return (
    <Dialog
      open={state.newPlaylistOpen}
      onOpenChange={newPlaylistOpen =>
        setState(previous => ({ ...previous, newPlaylistOpen }))
      }
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create a new playlist</DialogTitle>
        </DialogHeader>
        <form
          noValidate
          className='grid gap-4'
          onSubmit={async event => {
            event.preventDefault()
            if (state.playlistSaving) return
            const form = event.currentTarget
            const formData = new FormData(form)
            const name = String(formData.get('name') ?? '').trim()
            if (!name) {
              toast.error('Enter a playlist name.')
              return
            }
            setState(previous => ({
              ...previous,
              playlistSaving: true,
            }))
            try {
              const result = await createPlaylist(formData)
              if ('error' in result) {
                toast.error(result.error)
                return
              }
              setState(previous => ({
                ...previous,
                playlists: [
                  ...previous.playlists,
                  { id: result.id, name, tracks: [] },
                ],
                newPlaylistOpen: false,
              }))
              form.reset()
            } catch {
              toast.error('Couldn’t create your playlist. Please try again.')
            } finally {
              setState(previous => ({ ...previous, playlistSaving: false }))
            }
          }}
        >
          <Field>
            <FieldLabel htmlFor='playlist-name'>Name</FieldLabel>
            <Input
              id='playlist-name'
              name='name'
              placeholder='e.g. Late night jazz'
              autoComplete='off'
              required
              pattern='.*\S.*'
              className='text-base'
            />
          </Field>
          <DialogFooter>
            <Button
              className='w-full'
              type='submit'
              disabled={state.playlistSaving}
            >
              {state.playlistSaving ? 'Creating…' : 'Create playlist'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
